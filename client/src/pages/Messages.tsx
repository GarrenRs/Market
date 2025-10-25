import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import {
  MessageSquare,
  Send,
  Paperclip,
  Search,
} from 'lucide-react';
import type { Message, User } from '@shared/schema';

export default function Messages() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: conversations, isLoading: conversationsLoading } = useQuery<any[]>({
    queryKey: ['/api/messages/conversations'],
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ['/api/messages', selectedConversation],
    enabled: !!selectedConversation,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (data: { recipientId: string; projectId: string; content: string }) => {
      return await apiRequest('POST', '/api/messages', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
      queryClient.invalidateQueries({ queryKey: ['/api/messages/conversations'] });
      setMessageInput('');
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const conversation = conversations?.find(c => c.id === selectedConversation);
    if (!conversation) return;

    sendMessageMutation.mutate({
      recipientId: conversation.otherUser.id,
      projectId: conversation.projectId,
      content: messageInput,
    });
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const filteredConversations = conversations?.filter(conv =>
    searchQuery === '' ||
    conv.otherUser.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.otherUser.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.otherUser.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-4rem)] p-6 max-w-7xl mx-auto">
      <div className="flex flex-col h-full">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('dashboard.messages')}
          </h1>
          <p className="text-muted-foreground">
            {language === 'ar'
              ? 'تواصل مع أصحاب المشاريع والمطورين بشكل آمن ومشفر'
              : 'Communicate securely with project owners and developers'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
          {/* Conversations List */}
          <Card className="lg:col-span-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-card-border">
              <div className="relative">
                <Search className="absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={language === 'ar' ? 'بحث...' : 'Search...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 rtl:pr-3 rtl:pl-10"
                  data-testid="input-search-conversations"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversationsLoading ? (
                <div className="space-y-2 p-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-3">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredConversations && filteredConversations.length > 0 ? (
                <div className="divide-y divide-card-border">
                  {filteredConversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`
                        w-full text-right rtl:text-right ltr:text-left p-4 hover-elevate transition-colors
                        ${selectedConversation === conv.id ? 'bg-sidebar-accent' : ''}
                      `}
                      data-testid={`conversation-${conv.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-card-border">
                          <AvatarImage src={conv.otherUser.profileImageUrl || undefined} />
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {conv.otherUser.firstName?.[0] || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-card-foreground truncate">
                            {conv.otherUser.firstName && conv.otherUser.lastName
                              ? `${conv.otherUser.firstName} ${conv.otherUser.lastName}`
                              : conv.otherUser.email}
                          </div>
                          <div className="text-sm text-muted-foreground truncate">
                            {conv.lastMessage || (language === 'ar' ? 'لا توجد رسائل' : 'No messages')}
                          </div>
                        </div>
                        {conv.unreadCount > 0 && (
                          <div className="w-6 h-6 rounded-full bg-primary text-black text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {conv.unreadCount}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>{language === 'ar' ? 'لا توجد محادثات' : 'No conversations yet'}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Messages Area */}
          <Card className="lg:col-span-2 flex flex-col overflow-hidden">
            {selectedConversation ? (
              <>
                {/* Messages Header */}
                <div className="p-4 border-b border-card-border">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={conversations?.find(c => c.id === selectedConversation)?.otherUser.profileImageUrl}
                      />
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {conversations?.find(c => c.id === selectedConversation)?.otherUser.firstName?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-card-foreground">
                        {conversations?.find(c => c.id === selectedConversation)?.otherUser.firstName}{' '}
                        {conversations?.find(c => c.id === selectedConversation)?.otherUser.lastName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {language === 'ar' ? 'متصل' : 'Online'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messagesLoading ? (
                    <div className="space-y-4">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                          <Skeleton className="h-16 w-64 rounded-lg" />
                        </div>
                      ))}
                    </div>
                  ) : messages && messages.length > 0 ? (
                    <>
                      {messages.map((message) => {
                        const isOwnMessage = message.senderId === user?.id;
                        return (
                          <div
                            key={message.id}
                            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                            data-testid={`message-${message.id}`}
                          >
                            <div
                              className={`
                                max-w-[70%] rounded-lg p-4
                                ${isOwnMessage
                                  ? 'bg-primary text-black'
                                  : 'bg-card border border-card-border text-card-foreground'
                                }
                              `}
                            >
                              <p className="break-words">{message.content}</p>
                              <div
                                className={`text-xs mt-2 ${isOwnMessage ? 'text-black/70' : 'text-muted-foreground'}`}
                              >
                                {new Date(message.createdAt!).toLocaleTimeString(language, {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={messagesEndRef} />
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>{language === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}</p>
                        <p className="text-sm mt-1">
                          {language === 'ar' ? 'ابدأ المحادثة الآن' : 'Start the conversation now'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-card-border">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid="button-attach-file"
                    >
                      <Paperclip className="w-5 h-5" />
                    </Button>
                    <Input
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder={language === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                      className="flex-1"
                      data-testid="input-message"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim() || sendMessageMutation.isPending}
                      data-testid="button-send-message"
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">
                    {language === 'ar' ? 'اختر محادثة للبدء' : 'Select a conversation to start'}
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
