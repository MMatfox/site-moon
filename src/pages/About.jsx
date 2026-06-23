import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Shield, ShieldAlert, Download, Trash2, Mail, Send, Award, HelpCircle } from 'lucide-react';

export default function About({ language, user }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  const vn = language === 'vn' || language === 'sign';

  useEffect(() => {
    // Read local GDPR consent status
    const consent = localStorage.getItem('gdpr_consent_granted');
    setConsentGiven(consent === 'true');
  }, []);

  const handleConsentToggle = () => {
    const nextConsent = !consentGiven;
    setConsentGiven(nextConsent);
    localStorage.setItem('gdpr_consent_granted', String(nextConsent));
    localStorage.setItem('gdpr_consent_timestamp', new Date().toISOString());
  };

  const handleDownloadData = async () => {
    // Gather all local and database items for this user
    const nickname = user?.user_metadata?.username || 'Guest_Explorer';
    const emailAddr = user?.email || 'Guest_Session';
    const consentTime = localStorage.getItem('gdpr_consent_timestamp') || 'N/A';

    let scores = [];
    let rewards = [];

    try {
      const { data: scoreRecords } = await supabase.from('quiz_scores').select('*');
      if (scoreRecords) scores = scoreRecords;

      const { data: rewardRecords } = await supabase.from('rewards').select('*');
      if (rewardRecords) rewards = rewardRecords;
    } catch (e) {
      console.error("Could not fetch remote user logs: ", e);
    }

    const exportData = {
      user: {
        username: nickname,
        email: emailAddr,
        gdpr_consent: consentGiven,
        consent_timestamp: consentTime
      },
      quiz_records: scores,
      claimed_rewards: rewards,
      local_storage_dump: {
        points: localStorage.getItem('hue_craft_points') || '0',
        completed_tutorials: localStorage.getItem('mock_db_profiles') || '[]'
      }
    };

    // Generate JSON download file
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Hue_Craft_MyData_${nickname}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDeleteData = async () => {
    const confirm = window.confirm(vn
      ? "Cảnh báo! Bạn có chắc chắn muốn xóa toàn bộ thông tin cá nhân, điểm thưởng và voucher đã đổi khỏi hệ thống? Hành động này không thể hoàn tác."
      : "Warning! Are you sure you want to permanently erase all your profile, scores, and active vouchers from our database? This action is irreversible.");
    
    if (!confirm) return;

    try {
      // If logged in remote
      if (user?.id) {
        await supabase.from('profiles').delete().match({ id: user.id });
        await supabase.from('quiz_scores').delete().match({ user_id: user.id });
        await supabase.from('rewards').delete().match({ user_id: user.id });
      }
      
      // Clear all local states
      localStorage.clear();
      alert(vn ? "Dữ liệu cá nhân đã được xóa sạch hoàn toàn." : "Your personal data has been erased successfully.");
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert("Error deleting user details.");
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {vn ? "Giới thiệu dự án" : "About Hue Craft VR"}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
        {vn
          ? "Tìm hiểu về sứ mệnh bảo tồn làng nghề Huế bằng thực tế ảo và thiết lập quyền bảo mật dữ liệu."
          : "Learn about our mission to digitize Vietnam's craft legacy and exercise your privacy controls."}
      </p>

      {/* Grid: Left team details, Right contact & Privacy panel */}
      <div className="grid-cols-2">
        {/* Project Objectives */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div className="imperial-card">
            <h3 style={{ fontSize: '1.3rem', color: 'var(--hue-purple)', marginBottom: '12px' }}>
              🎯 {vn ? "Mục tiêu dự án" : "Project Objectives"}
            </h3>
            <p style={{ fontSize: '0.95rem', marginBottom: '15px' }}>
              {vn
                ? "Dự án số hóa di sản làng nghề Huế kết hợp thực tế ảo nhằm giới thiệu nghệ thuật tranh Sình, hoa giấy Thanh Tiên, hương Thủy Xuân đến gần hơn với du khách toàn cầu."
                : "Hue Craft VR preserves the delicate workflows of master artisans using web technology, giving everyone accessibility to Hue's historical crafts."}
            </p>
            <p style={{ fontSize: '0.95rem' }}>
              {vn
                ? "Chúng tôi mong muốn kích cầu du lịch bền vững thông qua hệ thống tích điểm đổi mã giảm giá tham quan, giúp tăng nguồn thu trực tiếp cho nghệ nhân địa phương."
                : "By converting quizzes into real local travel vouchers, we foster local eco-tourism and create direct income opportunities for workshop owners."}
            </p>
          </div>

          {/* Team and Partners */}
          <div className="imperial-card">
            <h3 style={{ fontSize: '1.3rem', color: 'var(--hue-purple)', marginBottom: '12px' }}>
              👥 {vn ? "Đội ngũ thực hiện & Đối tác" : "Development Team & Partners"}
            </h3>
            <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><strong>Viện Nghiên cứu Phát triển Thừa Thiên Huế (IDS Hue)</strong> - Đối tác cố vấn nội dung lịch sử.</li>
              <li><strong>Hue VR Creative Lab</strong> - Thiết kế mô hình 3D và quay phim panorama 360 độ.</li>
              <li><strong>Đại học Nghệ thuật Huế</strong> - Tư vấn hoa sen giấy và phối màu tranh cổ truyền.</li>
            </ul>
          </div>
        </div>

        {/* Right side: Security & GDPR compliance card + Contact Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Security & GDPR Settings */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '2px solid var(--hue-yellow)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '24px',
            boxShadow: '0 8px 25px var(--shadow-color)'
          }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--hue-purple)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={20} />
              <span>{vn ? "Bảo mật & Quyền riêng tư (RGPD / Decree 53)" : "Data Security & Privacy Control"}</span>
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {vn
                ? "Dự án cam kết tuân thủ Luật An ninh mạng Việt Nam và Quy chuẩn bảo vệ dữ liệu chung châu Âu (GDPR). Bạn có toàn quyền quản lý dữ liệu cá nhân."
                : "We conform strictly to GDPR guidelines and Vietnamese Cybersecurity Law. Use the controls below to download or wipe your session records."}
            </p>

            {/* Toggle consent checkbox */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '12px',
              background: 'var(--bg-tertiary)',
              borderRadius: '10px',
              marginBottom: '16px'
            }}>
              <input 
                type="checkbox" 
                id="gdpr-chk"
                checked={consentGiven}
                onChange={handleConsentToggle}
                style={{ marginTop: '4px', cursor: 'pointer' }}
              />
              <label htmlFor="gdpr-chk" style={{ fontSize: '0.8rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
                <strong>{vn ? "Đồng ý xử lý dữ liệu trải nghiệm" : "Agree to process cookies & scores"}</strong>
                <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {vn ? "Cho phép hệ thống lưu lịch sử đố vui và thưởng điểm đổi voucher." : "Allows storing scores and voucher history in the active database."}
                </span>
              </label>
            </div>

            {/* Actions button group */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button 
                onClick={handleDownloadData}
                style={{
                  background: 'var(--hue-purple)',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Download size={14} />
                <span>{vn ? "Tải dữ liệu của tôi" : "Download My Data"}</span>
              </button>

              <button 
                onClick={handleDeleteData}
                style={{
                  background: 'rgba(220,53,69,0.1)',
                  color: '#dc3545',
                  border: '1px solid rgba(220,53,69,0.2)',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Trash2 size={14} />
                <span>{vn ? "Xóa tài khoản / Dữ liệu" : "Delete My Data"}</span>
              </button>
            </div>
          </div>

          {/* Contact form */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '24px'
          }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--hue-purple)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={18} />
              <span>{vn ? "Liên hệ với ban quản lý dự án" : "Contact the Board"}</span>
            </h3>

            {contactSuccess && (
              <div style={{ background: 'rgba(77,182,172,0.1)', color: 'var(--hue-turquoise-dark)', padding: '10px 14px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '15px' }}>
                ✓ {vn ? "Tin nhắn của bạn đã được gửi thành công!" : "Thank you! Your message has been sent successfully."}
              </div>
            )}

            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input 
                type="text" 
                placeholder={vn ? "Họ và tên" : "Your Name"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none'
                }}
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none'
                }}
              />
              <textarea 
                rows="3" 
                placeholder={vn ? "Nội dung tin nhắn..." : "Type your message..."}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  resize: 'none'
                }}
              />
              <button className="btn-primary" type="submit" style={{ alignSelf: 'start' }}>
                <Send size={14} />
                <span>{vn ? "Gửi liên hệ" : "Send Message"}</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
