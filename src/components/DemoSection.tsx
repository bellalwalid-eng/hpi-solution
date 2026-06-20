"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Bot, User, Check, CheckCheck, Send, Store, Building, Stethoscope } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

// Static Darja messages defined outside the component
type Msg = { type: "user" | "bot"; text: string };

const SCENARIOS: Record<string, Msg[]> = {
  ecommerce: [
    { type: "user", text: "سلام، شحال السعر تاع هاد المنتوج؟ والتوصيل كاين؟" },
    { type: "bot", text: "مرحبا بيك خويا! 📦 السعر تاعو 4500 دج، والتوصيل متوفر لـ 58 ولاية.\n\nواش من ولاية راك حاب نبعثولك؟" },
    { type: "user", text: "أنا من وهران، شحال يدي وقت باه يلحقني؟" },
    { type: "bot", text: "التوصيل لوهران يدير 600 دج، ويلحقك في ظرف 24 إلى 48 ساعة كأقصى حد. 🚚\n\nنأكدولك الطلبية؟" },
    { type: "user", text: "ايه، أكدلي الطلبية." },
    { type: "bot", text: "ممتاز! ✅ تم تأكيد طلبيتك بنجاح.\n\nراح نبعثولك رسالة فيها رقم التتبع كي تخرج السلعة. شكرا على ثقتك في متجرنا! 😊" },
  ],
  realestate: [
    { type: "user", text: "سلام، راني نحوس على شقة F3 للبيع في وهران، تكون قريبة من البحر." },
    { type: "bot", text: "مرحبا بك! 🏠 عندنا بزاف خيارات تناسبك في وهران.\n\nحاليا، عندنا شقة F3 في أكيد لطفي وشقة أخرى في عين الترك تطل على البحر.\n\nتحب نبعثلك التصاور والأسعار؟" },
    { type: "user", text: "ايه، ابعثلي تاع عين الترك وعطيني السعر." },
    { type: "bot", text: "راني بعثتلك التصاور كامل! 📸\n\nشقة عين الترك السعر تاعها 1.2 مليار سنتيم، وقابلة للتفاوض شوية.\n\nتحب نبرمجولك زيارة تشوفها هاد السمانة؟ 📅" },
  ],
  clinic: [
    { type: "user", text: "صباح الخير، نحوس على موعد مع طبيب الأسنان في أقرب وقت ممكن." },
    { type: "bot", text: "صباح النور! 🦷 عيادة الأسنان ترحب بك.\n\nأقرب موعد متوفر هو غدوة على 10:00 صباحاً ولا نهار الخميس على 14:00. واش يساعدك؟" },
    { type: "user", text: "غدوة مع 10:00 صباحاً مليح." },
    { type: "bot", text: "ممتاز! ✅ تم تأكيد الموعد غداً على 10:00 صباحاً.\n\nيرجى إحضار بطاقة الشفاء معك. إذا احتجت تلغي الموعد، خبرنا من فضلك. نتمنى لك دوام الصحة! 🏥" },
  ]
};

type ScenarioKey = keyof typeof SCENARIOS;

export default function DemoSection() {
  const { t, dir, language } = useLanguage();

  const [activeTab, setActiveTab] = useState<ScenarioKey>("ecommerce");
  const [messages, setMessages] = useState<Msg[]>([SCENARIOS.ecommerce[0]]);
  const [isTyping, setIsTyping]   = useState(false);
  const chatAreaRef   = useRef<HTMLDivElement>(null);
  const t1 = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t2 = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear all pending timers
  const clearTimers = useCallback(() => {
    if (t1.current) clearTimeout(t1.current);
    if (t2.current) clearTimeout(t2.current);
  }, []);

  // Reset demo when tab or language changes
  useEffect(() => {
    clearTimers();
    setIsTyping(false);
    setMessages([SCENARIOS[activeTab][0]]);
  }, [activeTab, language, clearTimers]);

  // Auto-play simulation logic
  useEffect(() => {
    const currentScenario = SCENARIOS[activeTab];
    const currentIndex = messages.length;
    
    if (currentIndex < currentScenario.length) {
      const nextMsg = currentScenario[currentIndex];
      clearTimers();

      if (nextMsg.type === "bot") {
        t1.current = setTimeout(() => {
          setIsTyping(true);
          t2.current = setTimeout(() => {
            setIsTyping(false);
            setMessages((prev) => {
              if (prev.length !== currentIndex) return prev;
              return [...prev, nextMsg];
            });
          }, 1500); // 1.5s typing animation
        }, 800); // 0.8s pause before typing
      } else {
        // User message (delay to simulate reading time)
        t1.current = setTimeout(() => {
          setMessages((prev) => {
            if (prev.length !== currentIndex) return prev;
            return [...prev, nextMsg];
          });
        }, 2500); // 2.5s pause before user sends next message
      }
    } else {
      // Loop the simulation 5 seconds after it finishes
      clearTimers();
      t1.current = setTimeout(() => {
        setIsTyping(false);
        setMessages([currentScenario[0]]);
      }, 5000);
    }
    
    return () => clearTimers();
  }, [messages.length, activeTab, clearTimers]);

  // Scroll to bottom
  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleNextMessage = () => {
    const currentScenario = SCENARIOS[activeTab];
    const currentIndex = messages.length;
    
    if (currentIndex < currentScenario.length && currentScenario[currentIndex].type === "user" && !isTyping) {
      setMessages((prev) => [...prev, currentScenario[currentIndex]]);
    } else if (currentIndex >= currentScenario.length) {
      // Restart simulation
      clearTimers();
      setIsTyping(false);
      setMessages([currentScenario[0]]);
    }
  };

  const currentScenario = SCENARIOS[activeTab];
  const isFinished = messages.length >= currentScenario.length;
  // Make button always visually disabled since it's fully automatic now, but still clickable to skip
  const btnDisabled = true;

  const tabs = [
    { id: "ecommerce", icon: Store, label: t("demo.tab1") },
    { id: "realestate", icon: Building, label: t("demo.tab2") },
    { id: "clinic", icon: Stethoscope, label: t("demo.tab3") },
  ];

  return (
    <section id="demo" className="py-24 bg-[#1E1A4B] relative overflow-hidden">
      <div className="absolute top-0 ltr:right-0 rtl:left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-600/20 border border-secondary-400/30 text-secondary-400 text-sm font-medium mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary-400" />
            </span>
            {t("demo.badge")}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {t("demo.title1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-secondary-100">
              {t("demo.title2")}
            </span>
          </h2>
          <p className="text-lg text-primary-100 mb-8 leading-relaxed">{t("demo.desc")}</p>

          <ul className="space-y-4 mb-10">
            {[t("demo.point1"), t("demo.point2"), t("demo.point3"), t("demo.point4")].map(
              (item, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <div className="w-6 h-6 rounded-full bg-secondary-600/30 flex items-center justify-center">
                    <Check className="w-4 h-4 text-secondary-400" />
                  </div>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* WhatsApp Simulation */}
        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] flex flex-col gap-6" dir="ltr">
          
          {/* Scenario Tabs */}
          <div className="flex bg-[#12103a]/80 p-1.5 rounded-2xl border border-primary-700/50 backdrop-blur-sm z-20">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as ScenarioKey)}
                  className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? "bg-secondary-500 text-white shadow-lg" 
                      : "text-primary-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[10px] sm:text-xs font-bold">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Phone Frame */}
          <div className="relative rounded-[2.5rem] border-[8px] border-primary-800 bg-[#E5DDD5] h-[520px] sm:h-[600px] overflow-hidden shadow-2xl z-10 flex flex-col">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white p-4 flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6 text-[#075E54]" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm">HPI Assistant IA</h3>
                <p className="text-xs text-[#E1F5EE]">En ligne</p>
              </div>
            </div>

            {/* Chat Area — scrollable */}
            <div
              ref={chatAreaRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-[#E5DDD5] bg-[url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')] bg-cover"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-lg p-2.5 text-sm shadow-sm ${
                      msg.type === "user"
                        ? "bg-[#DCF8C6] rounded-tr-none text-[#303030]"
                        : "bg-white rounded-tl-none text-[#303030]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap" dir="rtl">
                      {msg.text}
                    </p>
                    <div className="text-[10px] text-gray-500 text-right mt-1 flex justify-end items-center gap-1">
                      10:24
                      {msg.type === "user" && <CheckCheck className="w-3 h-3 text-[#34B7F1]" />}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="bg-[#F0F0F0] p-2 flex items-center gap-2 shrink-0">
              <div className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-gray-500" dir={dir}>
                {t("demo.placeholder")}
              </div>
              <button
                onClick={handleNextMessage}
                disabled={btnDisabled}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  btnDisabled
                    ? "bg-gray-300 text-gray-500"
                    : "bg-[#00897B] text-white hover:bg-[#00796B]"
                }`}
              >
                {isFinished ? (
                  <User className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5 ml-1" />
                )}
              </button>
            </div>
          </div>

          {/* Decorative Badge — hidden on smallest screens to prevent overflow */}
          <div className={`absolute top-32 hidden sm:flex ${dir === "rtl" ? "-left-12" : "-right-12"} p-3 bg-white rounded-xl shadow-xl z-20 items-center gap-3 animate-float`}>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-sm font-bold text-gray-800">{t("demo.auto")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
