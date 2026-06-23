import React, { useState } from 'react';
import { Eye, Sun, Moon, Globe, LogIn, LogOut, Menu, X, Landmark } from 'lucide-react';

export default function Navbar({ 
  currentTab, 
  setTab, 
  theme, 
  setTheme, 
  contrast, 
  setContrast, 
  textSize, 
  setTextSize, 
  language, 
  setLanguage,
  signLanguage,
  setSignLanguage,
  user,
  onLogin,
  onLogout
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const isEn = language === 'en';

  const navItems = [
    { id: 'home', label: { vn: 'Trang chủ', en: 'Home' } },
    { id: 'villages', label: { vn: 'Làng nghề', en: 'Villages' } },
    { id: 'experiences', label: { vn: 'Trải nghiệm VR', en: 'VR Tour' } },
    { id: 'quiz', label: { vn: 'Thử thách', en: 'Quizzes' } },
    { id: 'rewards', label: { vn: 'Phần thưởng', en: 'Rewards' } },
    { id: 'community', label: { vn: 'Cộng đồng', en: 'Community' } },
    { id: 'about', label: { vn: 'Giới thiệu', en: 'About Us' } },
    { id: 'contact', label: { vn: 'Liên hệ', en: 'Contact' } }
  ];

  const t = {
    accessibility: isEn ? "Accessibility Options" : "Cài đặt Hỗ trợ",
    contrast: isEn ? "High Contrast" : "Độ tương phản cao",
    active: isEn ? "Active" : "Bật",
    inactive: isEn ? "Inactive" : "Tắt",
    theme: isEn ? "Theme" : "Giao diện",
    light: isEn ? "Light" : "Sáng",
    dark: isEn ? "Dark" : "Tối",
    textSize: isEn ? "Text Size" : "Cỡ chữ",
    large: isEn ? "Large" : "Lớn",
    normal: isEn ? "Normal" : "Thường",
    login: isEn ? "Login" : "Đăng nhập",
    logout: isEn ? "Logout" : "Đăng xuất",
    slogan: isEn ? "Virtual Reality Heritage" : "Di sản Thực tế ảo"
  };

  const handleNavClick = (id) => {
    setTab(id);
    setMenuOpen(false);
  };

  return (
    <nav style={{
      background: 'var(--bg-secondary)',
      borderBottom: '2px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '12px 0',
      transition: 'var(--transition-smooth)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative'
      }}>
        {/* Logo and Slogan */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap' }} onClick={() => handleNavClick('home')}>
          <div style={{
            background: 'var(--hue-purple)',
            color: '#ffffff',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid var(--hue-yellow)',
            flexShrink: 0
          }}>
            <Landmark size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            <span style={{ 
              fontWeight: 700, 
              fontSize: '1.3rem', 
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.5px',
              lineHeight: 1.2
            }}>
              Hue Craft <span style={{ color: 'var(--hue-yellow)' }}>VR</span>
            </span>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {t.slogan}
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div style={{ display: 'none', gap: '6px', alignItems: 'center', justifyContent: 'center', flex: 1, margin: '0 24px' }} className="desktop-menu-container">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link-btn ${currentTab === item.id ? 'active' : ''}`}
            >
              {isEn ? item.label.en : item.label.vn}
            </button>
          ))}
        </div>

        {/* Styles containing desktop media triggers and hover states */}
        <style>{`
          .nav-link-btn {
            background: transparent;
            color: var(--text-primary);
            border: none;
            flex: 1 1 0px;
            max-width: 116px;
            min-width: 88px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition-smooth);
            font-size: 0.76rem;
            letter-spacing: -0.1px;
            text-align: center;
            white-space: nowrap;
            box-sizing: border-box;
          }
          .nav-link-btn:hover {
            color: var(--hue-purple-light);
            background: rgba(111, 66, 193, 0.08);
          }
          .nav-link-btn.active {
            background: var(--hue-purple) !important;
            color: #ffffff !important;
          }
          .nav-link-btn:focus-visible {
            outline: 2px solid var(--hue-yellow);
            outline-offset: 2px;
          }
          .nav-link-btn:active {
            transform: scale(0.97);
          }
          [data-theme="dark"] .nav-link-btn:hover {
            color: var(--hue-yellow);
            background: rgba(244, 197, 66, 0.08);
          }
          [data-contrast="high"] .nav-link-btn:hover {
            text-decoration: underline;
            background: #111111;
          }

          .icon-btn {
            background: var(--bg-tertiary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: var(--transition-smooth);
          }
          .icon-btn:hover {
            background: var(--hue-purple);
            color: #ffffff;
            border-color: var(--hue-purple);
            transform: scale(1.05);
          }
          [data-theme="dark"] .icon-btn:hover {
            background: var(--hue-yellow);
            color: #121016;
            border-color: var(--hue-yellow);
          }

          .lang-opt-btn:hover {
            background: rgba(111, 66, 193, 0.1) !important;
          }
          [data-theme="dark"] .lang-opt-btn:hover {
            background: rgba(244, 197, 66, 0.15) !important;
          }

          @media(min-width: 1200px) {
            .desktop-menu-container { display: flex !important; }
            .mobile-menu-trigger { display: none !important; }
          }
        `}</style>

        {/* Controls (Accessibility, Language, Auth) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          
          {/* Accessibility Options Panel */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setAccessOpen(!accessOpen)}
              className="icon-btn"
              aria-label={t.accessibility}
            >
              <Eye size={20} />
            </button>

            {accessOpen && (
              <div style={{
                position: 'absolute',
                top: '50px',
                right: 0,
                background: 'var(--bg-secondary)',
                border: '2px solid var(--hue-yellow)',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                padding: '16px',
                width: '240px',
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '4px', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  {t.accessibility}
                </h4>
                
                {/* Contrast Toggle */}
                <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>{t.contrast}</span>
                  <button 
                    onClick={() => setContrast(contrast === 'high' ? 'normal' : 'high')}
                    style={{
                      background: contrast === 'high' ? 'var(--hue-yellow)' : 'var(--bg-tertiary)',
                      border: '1px solid var(--border-color)',
                      color: contrast === 'high' ? '#000000' : 'var(--text-primary)',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      fontWeight: 600
                    }}
                  >
                    {contrast === 'high' ? t.active : t.inactive}
                  </button>
                </div>

                {/* Theme Toggle */}
                <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>{t.theme}</span>
                  <button 
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    style={{
                      background: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                    {theme === 'dark' ? t.light : t.dark}
                  </button>
                </div>

                {/* Text Sizing */}
                <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>{t.textSize}</span>
                  <button 
                    onClick={() => setTextSize(textSize === 'large' ? 'normal' : 'large')}
                    style={{
                      background: textSize === 'large' ? 'var(--hue-purple)' : 'var(--bg-tertiary)',
                      color: textSize === 'large' ? '#ffffff' : 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      fontWeight: 600
                    }}
                  >
                    {textSize === 'large' ? t.large : t.normal}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Custom Language Dropdown Selector (Guarantees theme compliance) */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="icon-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0 12px',
                borderRadius: '20px',
                width: 'auto',
                height: '40px'
              }}
              title="Change Language"
            >
              <Globe size={16} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                {signLanguage ? "🖐️ VSL" : language === 'en' ? "EN" : "VI"}
              </span>
            </button>

            {langDropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                background: 'var(--bg-secondary)',
                border: '2px solid var(--hue-yellow)',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                padding: '6px',
                width: '150px',
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                {[
                  { code: 'vn', text: "Tiếng Việt", sign: false },
                  { code: 'en', text: "English", sign: false },
                  { code: 'sign', text: "Thủ ngữ 🖐️", sign: true }
                ].map(opt => {
                  const isSelected = opt.sign ? signLanguage : (!signLanguage && language === opt.code);
                  return (
                    <button
                      key={opt.code}
                      className="lang-opt-btn"
                      onClick={() => {
                        if (opt.sign) {
                          setLanguage('vn');
                          setSignLanguage(true);
                        } else {
                          setLanguage(opt.code);
                          setSignLanguage(false);
                        }
                        setLangDropdownOpen(false);
                      }}
                      style={{
                        background: isSelected ? 'var(--hue-purple)' : 'transparent',
                        color: isSelected ? '#ffffff' : 'var(--text-primary)',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        textAlign: 'left',
                        width: '100%',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Authentication Button */}
          {user ? (
            <button 
              onClick={onLogout}
              title={t.logout}
              className="icon-btn"
              style={{
                background: 'rgba(220, 53, 69, 0.1)',
                color: '#dc3545',
                borderColor: 'rgba(220, 53, 69, 0.2)'
              }}
            >
              <LogOut size={18} />
            </button>
          ) : (
            <button 
              onClick={onLogin}
              style={{
                background: 'var(--hue-purple)',
                color: '#ffffff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              <LogIn size={14} />
              <span>{t.login}</span>
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            className="mobile-menu-trigger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-secondary)',
          borderBottom: '2px solid var(--border-color)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 999,
          boxShadow: '0 10px 20px var(--shadow-color)'
        }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: currentTab === item.id ? 'var(--hue-purple)' : 'var(--bg-tertiary)',
                color: currentTab === item.id ? '#ffffff' : 'var(--text-primary)',
                border: 'none',
                padding: '12px',
                borderRadius: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                fontSize: '1rem',
                transition: 'var(--transition-smooth)'
              }}
            >
              {isEn ? item.label.en : item.label.vn}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
