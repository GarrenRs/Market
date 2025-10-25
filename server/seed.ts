import { storage } from "./storage";

export async function seedDatabase() {
  try {
    console.log("🌱 Seeding database with sample data...");

    // Create sample services
    const sampleServices = [
      {
        providerId: "sample-dev-1",
        title: "تطوير تطبيق ويب كامل",
        titleEn: "Full Stack Web Application Development",
        description: "بناء تطبيقات ويب حديثة باستخدام React و Node.js مع قاعدة بيانات PostgreSQL",
        descriptionEn: "Build modern web applications using React and Node.js with PostgreSQL database",
        category: "development" as const,
        price: "2500.00",
        duration: 30,
        tags: ["React", "Node.js", "PostgreSQL", "Full Stack"],
        isActive: true,
      },
      {
        providerId: "sample-dev-2",
        title: "تطوير تطبيقات الهاتف المحمول",
        titleEn: "Mobile App Development",
        description: "تصميم وتطوير تطبيقات iOS و Android باستخدام React Native",
        descriptionEn: "Design and develop iOS and Android apps using React Native",
        category: "development" as const,
        price: "3500.00",
        duration: 45,
        tags: ["React Native", "iOS", "Android", "Mobile"],
        isActive: true,
      },
      {
        providerId: "sample-dev-3",
        title: "حلول الذكاء الاصطناعي",
        titleEn: "AI Solutions",
        description: "تطوير حلول ذكاء اصطناعي مخصصة للأعمال باستخدام Python و TensorFlow",
        descriptionEn: "Develop custom AI solutions for business using Python and TensorFlow",
        category: "ai" as const,
        price: "5000.00",
        duration: 60,
        tags: ["AI", "Machine Learning", "Python", "TensorFlow"],
        isActive: true,
      },
      {
        providerId: "sample-marketer-1",
        title: "استراتيجية تسويق رقمي متكاملة",
        titleEn: "Comprehensive Digital Marketing Strategy",
        description: "خطة تسويقية شاملة للوصول إلى جمهورك المستهدف عبر جميع القنوات الرقمية",
        descriptionEn: "Complete marketing plan to reach your target audience across all digital channels",
        category: "marketing" as const,
        price: "1500.00",
        duration: 20,
        tags: ["Digital Marketing", "SEO", "Social Media", "Content Marketing"],
        isActive: true,
      },
      {
        providerId: "sample-educator-1",
        title: "دورة تدريبية في البرمجة",
        titleEn: "Programming Training Course",
        description: "دورة تدريبية متقدمة في تطوير الويب للمبتدئين والمحترفين",
        descriptionEn: "Advanced web development training course for beginners and professionals",
        category: "education" as const,
        price: "800.00",
        duration: 15,
        tags: ["Training", "Web Development", "Courses", "Education"],
        isActive: true,
      },
    ];

    for (const service of sampleServices) {
      try {
        await storage.createService(service);
      } catch (error) {
        console.log("Service already exists or error:", error);
      }
    }

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase().then(() => process.exit(0));
}
