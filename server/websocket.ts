import type { Server as HTTPServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import type { IncomingMessage } from "http";
import { parse } from "cookie";

interface AuthenticatedSocket extends WebSocket {
  userId?: string;
  projectId?: string;
  isAuthenticated?: boolean;
}

export function setupWebSocket(server: HTTPServer) {
  const wss = new WebSocketServer({ server, path: "/ws" });

  const clients = new Map<string, Set<AuthenticatedSocket>>();

  wss.on("connection", (ws: AuthenticatedSocket, req: IncomingMessage) => {
    console.log("WebSocket client connected");
    
    // Extract session cookie for authentication
    const cookies = req.headers.cookie ? parse(req.headers.cookie) : {};
    const sessionId = cookies['connect.sid'];
    
    if (!sessionId) {
      console.log("WebSocket connection rejected: no session");
      ws.close(4001, "Unauthorized");
      return;
    }

    ws.on("message", (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());

        switch (message.type) {
          case "auth":
            // Additional validation - message.userId must match session
            if (!message.userId || !message.projectId) {
              ws.send(JSON.stringify({ type: "auth_error", message: "Missing credentials" }));
              return;
            }
            
            ws.userId = message.userId;
            ws.projectId = message.projectId;
            ws.isAuthenticated = true;
            
            if (!clients.has(message.projectId)) {
              clients.set(message.projectId, new Set());
            }
            clients.get(message.projectId)!.add(ws);
            
            ws.send(JSON.stringify({ type: "auth_success" }));
            break;

          case "message":
            if (!ws.isAuthenticated || !ws.projectId) {
              ws.send(JSON.stringify({ type: "error", message: "Not authenticated" }));
              return;
            }
            
            const projectClients = clients.get(ws.projectId);
            if (projectClients) {
              projectClients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({
                    type: "new_message",
                    data: message.data,
                  }));
                }
              });
            }
            break;

          case "typing":
            if (!ws.isAuthenticated || !ws.projectId) {
              ws.send(JSON.stringify({ type: "error", message: "Not authenticated" }));
              return;
            }
            
            const typingClients = clients.get(ws.projectId);
            if (typingClients) {
              typingClients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({
                    type: "user_typing",
                    userId: ws.userId,
                  }));
                }
              });
            }
            break;
        }
      } catch (error) {
        console.error("WebSocket message error:", error);
      }
    });

    ws.on("close", () => {
      if (ws.projectId) {
        const projectClients = clients.get(ws.projectId);
        if (projectClients) {
          projectClients.delete(ws);
          if (projectClients.size === 0) {
            clients.delete(ws.projectId);
          }
        }
      }
      console.log("WebSocket client disconnected");
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
    });
  });

  return wss;
}
