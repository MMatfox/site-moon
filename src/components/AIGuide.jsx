import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, Volume2, VolumeX, Minimize2, Maximize2, User, Sparkles, X } from 'lucide-react';

export default function AIGuide({ language, signLanguage, currentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [mute, setMute] = useState(false);
  const chatEndRef = useRef(null);

  // Default greetings based on tab & language
  const greetings = {
    vn: "Xin chào! Tôi là Cô Huệ - Trợ lý ảo của bạn. Tôi có thể giúp gì cho bạn hôm nay về văn hóa và làng nghề Huế?",
    en: "Hello! I am Miss Hué - your AI guide. How can I help you explore Hue's cultural villages today?",
    sign: "Xin chào! [Mô tả bằng thủ ngữ] Chào mừng bạn đến với Hue Craft VR! 🖐️"
  };

  useEffect(() => {
    // Reset conversation with contextual greeting based on tab and language
    let text = greetings[signLanguage ? 'sign' : language] || greetings.en;
    
    if (currentTab === 'experiences') {
      text += language === 'en' 
        ? " Try coloring the Sình painting or making Thủy Xuân incense in the interactive games!"
        : " Hãy cùng trải nghiệm tô tranh làng Sình hay làm hương Thủy Xuân nhé!";
    } else if (currentTab === 'quiz') {
      text += language === 'en'
        ? " Ready to test your knowledge? Take the 5-question challenge to earn rewards!"
        : " Bạn đã sẵn sàng làm bài kiểm tra 5 câu hỏi để nhận các voucher ưu đãi chưa?";
    }

    setMessages([
      { id: 1, text, isBot: true }
    ]);
  }, [language, currentTab]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speakText = (text) => {
    if (mute) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/🖐️|✨|🏮/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Attempt to set matching language
    if (language === 'vn') {
      utterance.lang = 'vi-VN';
    } else {
      utterance.lang = 'en-US';
    }
    
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = (textToSend) => {
    const messageText = typeof textToSend === 'string' ? textToSend : input;
    if (!messageText.trim()) return;
    
    const userMsg = { id: Date.now(), text: messageText, isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulated AI response based on keyword matching
    setTimeout(() => {
      let botResponse = "";
      const lower = messageText.toLowerCase();

      if (lower.includes('sình') || lower.includes('sinh') || lower.includes('painting') || lower.includes('tranh')) {
        botResponse = language === 'en'
          ? "Sình Village woodblock prints date back over 400 years and are traditionally used for protective worship ceremonies in Central Vietnam."
          : "Tranh làng Sình có lịch sử hơn 400 năm, chủ yếu phục vụ cho mục đích thờ cúng, trừ tà và cầu bình an của người dân xứ Huế.";
      } else if (lower.includes('hương') || lower.includes('thủy xuân') || lower.includes('incense')) {
        botResponse = language === 'en'
          ? "Thủy Xuân is famous for colorful incense bouquets. The primary ingredients are cinnamon, cardamom, pine bark powder, and natural essential oils."
          : "Làng hương Thủy Xuân nổi tiếng với các bó chân hương rực rỡ sắc màu. Thành phần chính gồm bột trầm, quế, đinh hương và keo từ vỏ cây bời lời.";
      } else if (lower.includes('mũ') || lower.includes('nón') || lower.includes('chapeau') || lower.includes('phú cam') || lower.includes('hat')) {
        botResponse = language === 'en'
          ? "Phú Cam conical hats are renowned for their elegant form, made from thin green palm leaves and meticulously laced with 16 bamboo rings."
          : "Nón lá Phú Cam nổi tiếng với kiểu dáng thanh tao, làm từ lá nón tươi sấy trắng và khâu tay tỉ mỉ bằng 16 vành tre truyền thống.";
      } else if (lower.includes('hoa') || lower.includes('thanh tiên') || lower.includes('flower')) {
        botResponse = language === 'en'
          ? "Thanh Tiên paper flowers are crafted to worship ancestors, especially during Tet. They recreate flowers like lotuses, orchids, and cosmos."
          : "Hoa giấy Thanh Tiên được chế tác tinh xảo để dâng cúng tổ tiên vào dịp Tết. Các nghệ nhân làm ra hoa sen, hoa cúc, thược dược bằng giấy nhuộm màu tự nhiên.";
      } else if (lower.includes('bảo la') || lower.includes('bamboo') || lower.includes('tơ') || lower.includes('bao la')) {
        botResponse = language === 'en'
          ? "Bao La bamboo weaving creates extremely durable daily products like baskets, trays, and beautiful decoration lights from high-quality local bamboo."
          : "Làng đan lát Bao La nổi tiếng chế tác các sản phẩm gia dụng bằng tre tinh xảo như rổ, rá, thúng, và đèn lồng trang trí xuất khẩu.";
      } else if (lower.includes('đồng') || lower.includes('phường đúc') || lower.includes('bronze')) {
        botResponse = language === 'en'
          ? "Phường Đúc is the birthplace of outstanding royal bronze masterpieces including the sacred dynastic urns and bells in the Imperial Citadel."
          : "Phường Đúc là nơi đúc nên các kiệt tác đồng của triều Nguyễn, như Cửu Đỉnh trước Thế Miếu và quả chuông Đại Hồng Chung chùa Thiên Mụ.";
      } else if (lower.includes('recompense') || lower.includes('reward') || lower.includes('voucher') || lower.includes('quà')) {
        botResponse = language === 'en'
          ? "You can earn discount vouchers for homestays, local cafes, and souvenirs by scoring at least 4/5 correct answers on the village quizzes!"
          : "Bạn sẽ nhận được các voucher giảm giá homestay, quán cà phê và đồ lưu niệm khi hoàn thành xuất sắc các câu hỏi trắc nghiệm (đạt tối thiểu 4/5 điểm)!";
      } else {
        botResponse = language === 'en'
          ? "That is a fascinating aspect of Hue's heritage! Hue Craft VR offers interactive 3D models and VR maps to explore this further."
          : "Đó là một nét đẹp tuyệt vời trong di sản Huế! Hue Craft VR cung cấp các mô phỏng 3D và bản đồ thực tế ảo giúp bạn dễ dàng tìm hiểu sâu hơn.";
      }

      const botMsg = { id: Date.now() + 1, text: botResponse, isBot: true };
      setMessages(prev => [...prev, botMsg]);
      speakText(botResponse);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  const tags = language === 'en' 
    ? ['Sinh Paintings', 'Thuy Xuan Incense', 'Phu Cam Hat', 'Vouchers']
    : ['Tranh Sình', 'Hương Thủy Xuân', 'Nón Phú Cam', 'Voucher'];

  return (
    <div className="ai-guide-container">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button 
          className="ai-guide-trigger" 
          onClick={() => {
            setIsOpen(true);
            setTimeout(() => speakText(messages[messages.length - 1]?.text || ""), 400);
          }}
          aria-label={language === 'en' ? "Contact AI Guide Cô Huệ" : "Liên hệ trợ lý ảo Cô Huệ"}
        >
          <div style={{
            background: 'var(--hue-yellow)',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <Bot size={34} style={{ color: 'var(--hue-purple)' }} />
            <Sparkles size={16} style={{ position: 'absolute', top: '10px', right: '10px', color: 'var(--hue-purple)' }} />
          </div>
        </button>
      )}

      {/* Floating Chat window */}
      {isOpen && (
        <div className="ai-guide-window">
          {/* Header */}
          <div className="ai-guide-header">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                background: 'var(--hue-yellow)',
                padding: '6px',
                borderRadius: '50%',
                marginRight: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={20} style={{ color: 'var(--hue-purple)' }} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem' }}>Cô Huệ</strong>
                <span style={{ fontSize: '0.7rem', opacity: 0.9 }}>{language === 'en' ? "Virtual AI Guide" : "Trợ lý ảo Di sản"}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={() => {
                  window.speechSynthesis.cancel();
                  setMute(!mute);
                }}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
                title={mute ? (language === 'en' ? "Unmute speech" : "Bật âm thanh") : (language === 'en' ? "Mute speech" : "Tắt âm thanh")}
              >
                {mute ? <VolumeX size={18} /> : <Volume2 size={18} style={{ color: speaking ? 'var(--hue-yellow)' : '#fff' }} />}
              </button>
              <button 
                onClick={() => {
                  window.speechSynthesis.cancel();
                  setIsOpen(false);
                }}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Interactive Chat messages body */}
          <div className="ai-guide-body">
            {/* Sign Language Virtual Interpreter View (only visible when Sign Language is active) */}
            {signLanguage && (
              <div className="ai-guide-sign-video perfume-river-wave">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '0.75rem', textShadow: '1px 1px 2px #000' }}>
                    {language === 'en' ? "SIGN LANGUAGE INTERPRETER" : "THỦ NGỮ VIÊN"}
                  </span>
                  <div style={{
                    width: '35px',
                    height: '35px',
                    borderRadius: '50%',
                    border: '2px solid var(--hue-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#121016',
                    animation: 'pulse 1.5s infinite'
                  }}>
                    🖐️
                  </div>
                  <span style={{ fontSize: '0.6rem', opacity: 0.9 }}>{language === 'en' ? "[Interpreting...]" : "[Đang thông dịch...]"}</span>
                </div>
              </div>
            )}

            {messages.map(msg => (
              <div key={msg.id} className={`ai-message ${msg.isBot ? 'bot' : 'user'}`}>
                {msg.text}
                {msg.isBot && !mute && (
                  <button 
                    onClick={() => speakText(msg.text)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--hue-purple)',
                      cursor: 'pointer',
                      display: 'block',
                      marginTop: '4px',
                      fontSize: '0.75rem',
                      textDecoration: 'underline',
                      padding: 0
                    }}
                  >
                    {language === 'en' ? "Read aloud 🔊" : "Đọc thành tiếng 🔊"}
                  </button>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick reply tags */}
          <div style={{
            display: 'flex',
            gap: '6px',
            padding: '8px 12px',
            background: 'var(--bg-tertiary)',
            overflowX: 'auto',
            borderTop: '1px solid var(--border-color)'
          }}>
            {tags.map(tag => (
              <button 
                key={tag}
                onClick={() => handleSend(tag)}
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Input field */}
          <div className="ai-guide-input-container">
            <input 
              type="text" 
              className="ai-guide-input" 
              placeholder={language === 'en' ? "Ask about culture..." : "Hỏi về di sản làng nghề..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button id="ai-send-btn" className="ai-guide-send" onClick={() => handleSend()} aria-label={language === 'en' ? "Send message" : "Gửi tin nhắn"}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
