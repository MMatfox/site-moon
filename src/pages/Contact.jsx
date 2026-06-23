import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function Contact({ language }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const vn = language === 'vn' || language === 'sign';

  const t = {
    title: vn ? "Liên hệ với Ban Quản Lý" : "Contact Project Board",
    desc: vn 
      ? "Gửi tin nhắn trực tiếp cho chúng tôi để đóng góp ý kiến hoặc yêu cầu hợp tác số hóa di sản."
      : "Send us a direct message for inquiries, feedback, or digital partnership opportunities.",
    namePlaceholder: vn ? "Họ và tên" : "Full Name",
    emailPlaceholder: vn ? "Địa chỉ Email" : "Email Address",
    messagePlaceholder: vn ? "Nội dung tin nhắn..." : "Type your message here...",
    btnSend: vn ? "Gửi thông tin" : "Send Inquiry",
    successMsg: vn 
      ? "Cảm ơn bạn! Tin nhắn đã được chuyển đi thành công. Chúng tôi sẽ phản hồi sớm nhất." 
      : "Thank you! Your inquiry was sent successfully. We will get back to you shortly.",
    infoTitle: vn ? "Thông tin dự án" : "Project Information",
    address: vn 
      ? "Đường Huyền Trân Công Chúa, Phường Thủy Xuân, TP. Huế, Thừa Thiên Huế" 
      : "Huyen Tran Cong Chua Road, Thuy Xuan Ward, Hue City, Vietnam",
    office: vn ? "Văn phòng Điều phối Di sản Số" : "Digital Heritage Office",
    phone: "+84 (0) 234 3823 456",
    email: "contact@huecraftvr.vn"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px', maxWidth: '1000px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {t.title}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
        {t.desc}
      </p>

      <div className="grid-cols-2" style={{ gap: '40px' }}>
        {/* Contact details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="imperial-card" style={{ height: '100%' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--hue-purple)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={20} />
              <span>{t.infoTitle}</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--hue-purple)', background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '50%' }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text-primary)' }}>{t.office}</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.address}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--hue-purple)', background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '50%' }}>
                  <Phone size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text-primary)' }}>{vn ? "Điện thoại" : "Phone"}</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.phone}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--hue-purple)', background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '50%' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--text-primary)' }}>Email</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.email}</span>
                </div>
              </div>
            </div>

            {/* Accent divider line */}
            <div className="imperial-divider" style={{ marginTop: '30px', opacity: 0.4 }} />
          </div>
        </div>

        {/* Contact form card */}
        <div className="imperial-card">
          {submitted && (
            <div style={{
              background: 'rgba(77, 182, 172, 0.15)',
              color: 'var(--hue-turquoise-dark)',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '0.9rem',
              marginBottom: '20px',
              border: '1px solid var(--hue-turquoise)'
            }}>
              ✓ {t.successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <input 
                type="text" 
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
              />
            </div>

            <div>
              <input 
                type="email" 
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
              />
            </div>

            <div>
              <textarea 
                rows="5" 
                placeholder={t.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  resize: 'none',
                  transition: 'border-color 0.2s'
                }}
              />
            </div>

            <button className="btn-primary" type="submit" style={{ alignSelf: 'flex-start', padding: '12px 30px' }}>
              <Send size={16} />
              <span>{t.btnSend}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
