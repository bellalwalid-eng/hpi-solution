"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Bot, User, Check, CheckCheck, Send } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

// Static Darja messages defined outside the component
// so they never change reference and don't trigger extra effects
const DARJA = {
  msg1_user: "سلام، سمعت على خدمات الذكاء الاصطناعي تاعكم، كيفاش تقدرو تعاونوني في التجارة تاعي؟",
  msg1_bot:  "مرحبا بيك خويا! 🤖 عندنا وكلاء ذكاء اصطناعي يخدمو 24/7 بدلك:\n\n✅ يردو على كلايونك في أقل من ثانيتين\n✅ يكونفيرمو الكومونداو أوتوماتيك\n✅ يحجزو المواعيد وحدهم\n\nواش عندك شركة أو متجر؟",
  msg2_user: "ايه، عندي متجر أونلاين وكانش وقت نرد على الرسايل.",
  msg2_bot:  "مريقلة! 🎉 هذا بالضبط علاش HPI Solution موجودين!\n\nالروبو تاعنا يرد على كل رسالة، يكونفيرم الكومونداو ويتابع مع الكلايون أوتوماتيك — وأنت تنعس! 😄\n\nنديرو ليك ديمو مجاني؟ ✅",
};

type Msg = { type: "user" | "bot"; text: string };

export default function DemoSection() {
  const { t, dir, language } = useLanguage();

  const [messages, setMessages] = useState<Msg[]>([{ type: "user", text: DARJA.msg1_user }]);
  const [isTyping, setIsTyping]   = useState(false);
  const chatAreaRef   = useRef<HTMLDivElement>(null);
  const t1 = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t2 = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear all pending timers
  const clearTimers = useCallback(() => {
    if (t1.current) clearTimeout(t1.current);
    if (t2.current) clearTimeout(t2.current);
  }, []);

  // Reset demo when language changes
  useEffect(() => {
    clearTimers();
    setIsTyping(false);
    setMessages([{ type: "user", text: DARJA.msg1_user }]);
  }, [language, clearTimers]);

  // Bot auto-reply logic — only triggers at length 1 or 3
  useEffect(() => {
    if (messages.length === 1) {
      clearTimers();
      t1.current = setTimeout(() => {
        setIsTyping(true);
        t2.current = setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => {
            // Guard: only add if still at length 1
            if (prev.length !== 1) return prev;
            return [...prev, { type: "bot", text: DARJA.msg1_bot }];
          });
        }, 1500);
      }, 1000);
    } else if (messages.length === 3) {
      clearTimers();
      t1.current = setTimeout(() => {
        setIsTyping(true);
        t2.current = setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => {
            // Guard: only add if still at length 3
            if (prev.length !== 3) return prev;
            return [...prev, { type: "bot", text: DARJA.msg2_bot }];
          });
        }, 1500);
      }, 1000);
    }

    return () => clearTimers();
  }, [messages.length, clearTimers]);

  // Scroll to bottom whenever messages or typing state changes
  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleNextMessage = () => {
    if (messages.length === 2 && !isTyping) {
      setMessages((prev) => [...prev, { type: "user", text: DARJA.msg2_user }]);
    } else if (messages.length === 4) {
      clearTimers();
      setIsTyping(false);
      setMessages([{ type: "user", text: DARJA.msg1_user }]);
    }
  };

  const btnDisabled = isTyping || messages.length === 1 || messages.length === 3;

  return (
    <section id="demo" className="py-24 bg-[#1E1A4B] relative overflow-hidden">
      <div className="absolute top-0 ltr:right-0 rtl:left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-600/20 border border-secondary-400/30 text-secondary-400 text-sm font-medium mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary-400" />
            </span>
            {t("demo.badge")}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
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
        <div className="relative mx-auto w-full max-w-sm" dir="ltr">
          {/* Phone Frame */}
          <div className="relative rounded-[2.5rem] border-[8px] border-primary-800 bg-[#E5DDD5] h-[600px] overflow-hidden shadow-2xl z-10 flex flex-col">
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
                {messages.length === 4 ? (
                  <User className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5 ml-1" />
                )}
              </button>
            </div>
          </div>

          {/* Decorative Badge */}
          <div className={`absolute top-20 ${dir === "rtl" ? "-left-12" : "-right-12"} p-3 bg-white rounded-xl shadow-xl z-20 flex items-center gap-3 animate-float`}>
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
