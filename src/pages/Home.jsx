import React, { useState } from 'react';
import { PlayCircle, Milestone, Users, Award, BookOpen, ShieldCheck } from 'lucide-react';

export default function Home({ setTab, language, signLanguage }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Translation mappings aligned with structural requirements
  const content = {
    vn: {
      title: "Découvrez le patrimoine de Hué nhờ thực tế ảo",
      description: "Vinh hạnh trải nghiệm không gian văn hóa nhập vai trực tuyến tại các làng nghề truyền thống Huế nhờ thực tế ảo. Tương tác trực tiếp với các hoạt động chế tác, tìm hiểu lịch sử lâu đời và nhận ngay các phần thưởng hấp dẫn từ hệ sinh thái du lịch cố đô.",
      btnStart: "Bắt đầu hành trình",
      btnVillages: "Khám phá các làng nghề",
      btnRewards: "Nhận phần thưởng",
      btnVideo: "Xem video giới thiệu",
      statVillages: "Làng nghề tham gia",
      statExperiences: "Lượt trải nghiệm",
      statArtisans: "Nghệ nhân đồng hành",
      introTitle: "Tầm nhìn của chúng tôi",
      introBody: "Dự án 'Hue Craft VR' hướng tới việc bảo tồn và phát triển các giá trị văn hóa nghệ thuật thủ công truyền thống của Cố đô Huế thông qua công nghệ thực tế ảo hiện đại. Chúng tôi tạo dựng cầu nối vững chắc giữa giá trị lịch sử và tương lai số, đem di sản đến gần hơn với cộng đồng toàn cầu.",
      card1Title: "Tham quan thực tế ảo 360°",
      card1Body: "Bước chân trực tiếp vào các xưởng chế tác thủ công sống động thông qua công nghệ xoay 360 độ trên trình duyệt hoặc kính VR.",
      card2Title: "Trò chơi tương tác",
      card2Body: "Trải nghiệm quy trình chế tác thực tế: tô màu tranh điệp, đan tre hay se nhang trầm qua các mini-game trực quan.",
      card3Title: "Du lịch & Quà tặng",
      card3Body: "Vượt qua thử thách đố vui kiến thức để nhận ngay mã QR giảm giá dịch vụ ăn uống, lưu trú và mua sắm tại Huế."
    },
    en: {
      title: "Discover Hue's Heritage Through Virtual Reality",
      description: "Experience a deep immersion in Hue's historical craft villages. Interact with artisans, learn their ancient procedures, and unlock real discount vouchers to explore the Perfume River's cultural ecosystem.",
      btnStart: "Start Journey",
      btnVillages: "Discover Craft Villages",
      btnRewards: "Receive Rewards",
      btnVideo: "Watch Intro Video",
      statVillages: "Craft Villages",
      statExperiences: "Virtual Visits",
      statArtisans: "Honored Artisans",
      introTitle: "Our Vision",
      introBody: "Hue Craft VR combines digital innovation with ancient craft values to preserve Vietnam's cultural masterpieces, connecting local workshops to global explorers.",
      card1Title: "360° VR Tour",
      card1Body: "Step inside authentic ateliers using VR technology. Panning and interactive hot-spots guide your steps.",
      card2Title: "Craft Mini-Games",
      card2Body: "Assemble conical hats, color block prints, or shape incense rods in interactive browser games.",
      card3Title: "Real Travel Vouchers",
      card3Body: "Pass knowledge quizzes to receive instant QR code rewards for your next trip to Hue."
    }
  };

  const t = language === 'en' ? content.en : content.vn;

  return (
    <div style={{ paddingBottom: '60px' }}>
      
      {/* Dynamic 360 Video Simulated Banner */}
      <div 
        className="perfume-river-wave"
        style={{
          height: '560px',
          width: '100%',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          textAlign: 'center',
          overflow: 'hidden',
          boxShadow: 'inset 0 -100px 100px rgba(0,0,0,0.5)'
        }}
      >
        {/* Animated pattern floating layer */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(circle, rgba(111,66,193,0.15) 10%, transparent 60%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 10, paddingInline: '20px' }}>
          
          {/* Main Title */}
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 700,
            textShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
            marginBottom: '20px',
            fontFamily: 'var(--font-heading)',
            color: '#ffffff'
          }}>
            {t.title}
          </h1>
          
          {/* Slogan */}
          <h2 style={{
            fontSize: '1.4rem',
            fontWeight: 500,
            color: 'var(--hue-yellow)',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
            marginBottom: '20px',
            fontFamily: 'var(--font-body)'
          }}>
            {language === 'en' 
              ? "“Touch the Heritage - Discover Hue via Virtual Reality”" 
              : "« Chạm tay vào di sản – Khám phá Huế qua Thực tế ảo »"}
          </h2>
          
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '1.15rem',
            lineHeight: '1.7',
            marginBottom: '35px',
            maxWidth: '700px',
            marginInline: 'auto'
          }}>
            {t.description}
          </p>

          {/* Action buttons */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px'
          }}>
            <button className="btn-accent" onClick={() => setTab('experiences')}>
              <Milestone size={18} />
              <span>{t.btnStart}</span>
            </button>
            <button className="btn-primary" onClick={() => setTab('villages')} style={{ background: 'var(--hue-purple)' }}>
              <span>{t.btnVillages}</span>
            </button>
            <button className="btn-secondary" onClick={() => setTab('rewards')} style={{ borderColor: 'var(--hue-yellow)', color: 'var(--hue-yellow)' }}>
              <span>{t.btnRewards}</span>
            </button>
            <button className="btn-secondary" onClick={() => setShowVideoModal(true)} style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#fff', borderColor: '#fff' }}>
              <PlayCircle size={18} />
              <span>{t.btnVideo}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="container" style={{ marginTop: '-40px', position: 'relative', zIndex: 10, paddingInline: '20px' }}>
        <div style={{
          background: 'var(--bg-secondary)',
          border: '2px solid var(--hue-yellow)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: '0 15px 40px var(--shadow-color)',
          padding: '30px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '30px',
          textAlign: 'center'
        }}>
          <div>
            <div style={{
              background: 'rgba(111, 66, 193, 0.1)',
              color: 'var(--hue-purple)',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}>
              <Milestone size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--text-primary)', margin: 0, fontWeight: 700 }}>6</h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{t.statVillages}</p>
          </div>

          <div style={{ borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }} className="stat-border">
            <div style={{
              background: 'rgba(77, 182, 172, 0.1)',
              color: 'var(--hue-turquoise)',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}>
              <Award size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--text-primary)', margin: 0, fontWeight: 700 }}>14,250+</h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{t.statExperiences}</p>
          </div>

          <div>
            <div style={{
              background: 'rgba(244, 197, 66, 0.1)',
              color: 'var(--hue-yellow-dark)',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}>
              <Users size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--text-primary)', margin: 0, fontWeight: 700 }}>84</h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{t.statArtisans}</p>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) {
          .stat-border {
            border-left: none !important;
            border-right: none !important;
            border-top: 1px solid var(--border-color);
            border-bottom: 1px solid var(--border-color);
            padding: 20px 0;
          }
        }
      `}</style>

      {/* Visional Intro Paragraph */}
      <div className="container" style={{ marginTop: '70px', paddingInline: '20px' }}>
        <div className="grid-cols-2" style={{ alignItems: 'center', gap: '50px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', color: 'var(--hue-purple)', marginBottom: '20px' }}>
              {t.introTitle}
            </h2>
            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '20px' }}>
              {t.introBody}
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', margin: 0 }}>
              {language === 'en'
                ? "Through interactive VR and mobile-responsive virtual guides, we provide an accessible window to centuries-old techniques, fostering inclusive learning for schools, scholars, and global travelers alike."
                : "Thông qua các trải nghiệm thực tế ảo trực quan và hướng dẫn viên hỗ trợ tiếp cận đa năng, chúng tôi đem lại cơ hội khám phá di sản rộng mở cho tất cả mọi người, thúc đẩy sự hòa nhập xã hội và phát triển văn hóa bền vững."}
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              width: '100%',
              height: '300px',
              borderRadius: 'var(--border-radius-lg)',
              background: 'url("https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800") center/cover no-repeat',
              border: '3px solid var(--hue-yellow)',
              boxShadow: '0 15px 35px var(--shadow-color)'
            }} />
          </div>
        </div>
      </div>

      {/* Feature cards grids */}
      <div className="container" style={{ marginTop: '90px', paddingInline: '20px' }}>
        <div className="grid-cols-3">
          <div className="imperial-card">
            <div style={{ color: 'var(--hue-purple)', marginBottom: '16px' }}><BookOpen size={32} /></div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{t.card1Title}</h3>
            <p style={{ fontSize: '0.95rem' }}>{t.card1Body}</p>
          </div>

          <div className="imperial-card">
            <div style={{ color: 'var(--hue-turquoise)', marginBottom: '16px' }}><BookOpen size={32} /></div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{t.card2Title}</h3>
            <p style={{ fontSize: '0.95rem' }}>{t.card2Body}</p>
          </div>

          <div className="imperial-card">
            <div style={{ color: 'var(--hue-yellow-dark)', marginBottom: '16px' }}><Award size={32} /></div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{t.card3Title}</h3>
            <p style={{ fontSize: '0.95rem' }}>{t.card3Body}</p>
          </div>
        </div>
      </div>

      {/* Presentation Video Modal Popup */}
      {showVideoModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          zIndex: 3000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '3px solid var(--hue-yellow)',
            width: '100%',
            maxWidth: '800px',
            borderRadius: 'var(--border-radius-lg)',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setShowVideoModal(false)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'var(--hue-purple)',
                color: '#fff',
                border: 'none',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontWeight: 'bold',
                zIndex: 10
              }}
            >
              ✕
            </button>
            <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
              {/* Embed beautiful Youtube video */}
              <iframe 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                src="https://www.youtube.com/embed/t7z6mHw9_8w?autoplay=1" 
                title="Hue Virtual Tour Introduction" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>

              {/* Sign Language Overlay Video for media accessibility */}
              {signLanguage && (
                <div style={{
                  position: 'absolute',
                  bottom: '15px',
                  right: '15px',
                  width: '140px',
                  height: '105px',
                  background: '#111',
                  border: '2px solid var(--hue-yellow)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 20,
                  overflow: 'hidden'
                }} className="perfume-river-wave">
                  <div style={{ textAlign: 'center', color: '#fff', fontSize: '0.65rem', padding: '4px' }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: '2px' }}>🖐️</div>
                    <span style={{ fontWeight: 'bold' }}>LSV Interpreter</span>
                    <div style={{ opacity: 0.8, fontSize: '0.55rem' }}>[Sign Language]</div>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: '16px', background: 'var(--bg-secondary)' }}>
              <h3 style={{ color: 'var(--hue-purple)', marginBottom: '8px' }}>
                {language === 'en' ? "Hue Craft Villages Through the Lens of Technology" : "Bản sắc làng nghề Huế qua góc nhìn công nghệ"}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                {language === 'en'
                  ? "A short video showcasing the scenic Perfume River, hand-stitched conical hats, and the creative spirit of Thủy Xuân incense artisans."
                  : "Đoạn phim ngắn giới thiệu vẻ đẹp chân thực của dòng sông Hương, chiếc nón lá khâu tay và đôi bàn tay tài hoa của người nghệ nhân Thủy Xuân."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
