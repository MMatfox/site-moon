import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AIGuide from './components/AIGuide';
import Home from './pages/Home';
import Villages from './pages/Villages';
import Experiences from './pages/Experiences';
import Quiz from './pages/Quiz';
import Rewards from './pages/Rewards';
import Community from './pages/Community';
import About from './pages/About';
import Contact from './pages/Contact';
import { supabase, isSupabaseOffline } from './supabaseClient';
import { ShieldCheck, Info, Eye, X, LogIn } from 'lucide-react';

export default function App() {
  // Navigation & UI Configuration States
  const [tab, setTab] = useState('home');
  const [theme, setTheme] = useState('dark'); // Default: dark theme
  const [contrast, setContrast] = useState('normal'); // normal / high
  const [textSize, setTextSize] = useState('normal'); // normal / large
  const [language, setLanguage] = useState('vn'); // vn / en
  const [signLanguage, setSignLanguage] = useState(false); // Sign language active flag
  const [user, setUser] = useState(null);
  
  // Login Modal States
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Point ledger
  const [points, setPoints] = useState(() => {
    const localPts = localStorage.getItem('hue_craft_points');
    return localPts ? parseInt(localPts, 10) : 0;
  });

  // GDPR Consent status
  const [showConsent, setShowConsent] = useState(() => {
    return localStorage.getItem('gdpr_consent_granted') === null;
  });

  // Watch UI accessibility settings and apply to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', contrast);
  }, [contrast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-size', textSize);
  }, [textSize]);

  // Update browser tab title dynamically based on active language
  useEffect(() => {
    document.title = language === 'en'
      ? "Hue Craft VR - Discover Hue's Heritage in Virtual Reality"
      : "Hue Craft VR - Khám phá Di sản Làng nghề Huế qua Thực tế ảo";
  }, [language]);

  // Synchronize points with localStorage
  useEffect(() => {
    localStorage.setItem('hue_craft_points', String(points));
    // Sync points with Supabase profile if logged in and not guest
    if (user?.id && !user.id.startsWith('guest-')) {
      supabase.from('profiles').update({ points }).match({ id: user.id })
        .then(() => console.log("Points synced to Supabase profile."));
    }
  }, [points, user]);

  // Check auth user status on load
  useEffect(() => {
    // Check for local guest user first
    const guestUserStr = localStorage.getItem('hue_craft_guest_user');
    if (guestUserStr) {
      setUser(JSON.parse(guestUserStr));
      return;
    }

    if (!isSupabaseOffline) {
      supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) {
          setUser(user);
          // Fetch remote points if user is authenticated
          supabase.from('profiles')
            .select('points')
            .match({ id: user.id })
            .then(({ data }) => {
              if (data && data.length > 0) {
                setPoints(data[0].points);
              }
            });
        }
      });
    }
  }, []);

  const handleOAuthLogin = async (provider) => {
    setLoginError('');
    setLoginLoading(true);

    if (isSupabaseOffline) {
      // Simulate successful OAuth login in offline/local mode
      setTimeout(() => {
        const mockUser = {
          id: `guest-${provider}-${Math.random().toString(36).substr(2, 9)}`,
          email: `explorer.${provider}@example.com`,
          user_metadata: {
            username: provider === 'google' ? 'Google_Explorer' : 'Facebook_Explorer',
            avatar_url: provider === 'google' 
              ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
              : 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100'
          }
        };
        localStorage.setItem('hue_craft_guest_user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoginLoading(false);
        setShowLoginModal(false);
      }, 800);
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: provider,
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) throw error;
    } catch (error) {
      console.error(`${provider} login failed: `, error.message);
      setLoginError(
        language === 'en' 
          ? `Could not initiate ${provider} Login. Please use the Guest Explorer option.`
          : `Không thể kết nối Đăng nhập ${provider}. Vui lòng sử dụng tài khoản Khách.`
      );
      setLoginLoading(false);
    }
  };

  const handleGuestLogin = () => {
    const mockUser = {
      id: `guest-local-${Math.random().toString(36).substr(2, 9)}`,
      email: 'guest.explorer@huecraftvr.vn',
      user_metadata: {
        username: language === 'en' ? 'Guest_Explorer' : 'Khách_Khám_Phá',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'
      }
    };
    localStorage.setItem('hue_craft_guest_user', JSON.stringify(mockUser));
    setUser(mockUser);
    setShowLoginModal(false);
  };

  const handleLogout = async () => {
    if (user?.id && user.id.startsWith('guest-')) {
      localStorage.removeItem('hue_craft_guest_user');
      setUser(null);
      return;
    }

    if (!isSupabaseOffline) {
      const { error } = await supabase.auth.signOut();
      if (error) console.error("Logout failed: ", error.message);
    }
    setUser(null);
  };

  const acceptConsent = () => {
    localStorage.setItem('gdpr_consent_granted', 'true');
    localStorage.setItem('gdpr_consent_timestamp', new Date().toISOString());
    setShowConsent(false);
  };

  const denyConsent = () => {
    localStorage.setItem('gdpr_consent_granted', 'false');
    setShowConsent(false);
  };

  const renderActivePage = () => {
    switch (tab) {
      case 'home':
        return <Home setTab={setTab} language={language} signLanguage={signLanguage} />;
      case 'villages':
        return <Villages language={language} signLanguage={signLanguage} />;
      case 'experiences':
        return <Experiences language={language} user={user} setPoints={setPoints} currentPoints={points} />;
      case 'quiz':
        return <Quiz language={language} user={user} setPoints={setPoints} />;
      case 'rewards':
        return <Rewards language={language} user={user} currentPoints={points} setPoints={setPoints} />;
      case 'community':
        return <Community language={language} user={user} />;
      case 'about':
        return <About language={language} user={user} />;
      case 'contact':
        return <Contact language={language} />;
      default:
        return <Home setTab={setTab} language={language} signLanguage={signLanguage} />;
    }
  };

  const vn = language === 'vn';

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar 
        currentTab={tab} 
        setTab={setTab} 
        theme={theme} 
        setTheme={setTheme} 
        contrast={contrast} 
        setContrast={setContrast} 
        textSize={textSize} 
        setTextSize={setTextSize} 
        language={language} 
        setLanguage={setLanguage}
        signLanguage={signLanguage}
        setSignLanguage={setSignLanguage}
        user={user}
        onLogin={() => {
          setLoginError('');
          setShowLoginModal(true);
        }}
        onLogout={handleLogout}
      />

      {/* Main Content Space */}
      <main className="main-content">
        {renderActivePage()}
      </main>

      {/* Floating AI guide assistant helper */}
      <AIGuide language={language} signLanguage={signLanguage} currentTab={tab} />

      {/* Footer Area */}
      <footer style={{
        background: 'var(--bg-secondary)',
        borderTop: '2px solid var(--border-color)',
        padding: '40px 20px',
        textAlign: 'center',
        marginTop: 'auto',
        color: 'var(--text-secondary)',
        fontSize: '0.85rem'
      }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          
          {/* Logo Title */}
          <div>
            <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontFamily: 'var(--font-heading)' }}>
              Hue Craft <span style={{ color: 'var(--hue-yellow)' }}>VR</span> 🏮
            </strong>
            <p style={{ margin: '5px 0 0', fontSize: '0.75rem' }}>
              {language === 'en' 
                ? "Digital Cultural Immersion Project - Hue, Vietnam © 2026" 
                : "Dự án Số hóa Di sản Văn hóa Làng nghề Huế © 2026"}
            </p>
          </div>

          {/* Social logos simulation */}
          <div style={{ display: 'flex', gap: '15px', fontSize: '1.2rem', cursor: 'pointer' }}>
            <span>🔵 Facebook</span> • <span>🔴 Youtube</span> • <span>🌐 Website</span>
          </div>

          {/* Compliance stamps */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
            background: 'var(--bg-tertiary)',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid var(--border-color)',
            fontSize: '0.75rem'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={14} style={{ color: 'var(--hue-turquoise-dark)' }} />
              {language === 'en' ? "GDPR Compliant" : "Tuân thủ GDPR"}
            </span>
            <span>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={14} style={{ color: 'var(--hue-turquoise-dark)' }} />
              Decree 53/2022/ND-CP Cybersecurity Vietnam
            </span>
            <span>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Eye size={14} style={{ color: 'var(--hue-purple)' }} />
              {language === 'en' ? "WCAG AA Accessible" : "Hỗ trợ Tiếp cận WCAG AA"}
            </span>
          </div>
        </div>
      </footer>

      {/* GDPR Data Consent Overlay Banner */}
      {showConsent && (
        <div className="consent-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Info size={24} style={{ color: 'var(--hue-purple)', flexShrink: 0 }} />
            <p style={{ fontSize: '0.8rem', margin: 0, textAlign: 'left' }}>
              {language === 'en' 
                ? "Hue Craft VR uses standard web cookies and local storage to trace your quiz scores and reward points. We comply strictly with GDPR (EU) and Vietnamese Decree 53/2022/ND-CP cybersecurity guidelines."
                : "Hue Craft VR sử dụng cookie chuẩn và bộ nhớ cục bộ nhằm lưu điểm thử thách của bạn để đổi quà. Hệ thống bảo mật thông tin tuyệt đối và tuân thủ chặt chẽ quy chuẩn RGPD (Châu Âu) và Nghị định 53/2022/NĐ-CP (Việt Nam)."}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
            <button 
              onClick={denyConsent}
              style={{
                background: 'transparent',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              {language === 'en' ? "Decline" : "Từ chối"}
            </button>
            <button 
              onClick={acceptConsent}
              style={{
                background: 'var(--hue-purple)',
                color: '#ffffff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '20px',
                fontWeight: 'bold',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              {language === 'en' ? "Accept" : "Đồng ý"}
            </button>
          </div>
        </div>
      )}

      {/* Beautiful Styled Login Modal */}
      {showLoginModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '2px solid var(--hue-yellow)',
            width: '100%',
            maxWidth: '420px',
            borderRadius: 'var(--border-radius-lg)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
            padding: '30px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowLoginModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px'
              }}
            >
              <X size={20} />
            </button>

            {/* Title */}
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'var(--hue-purple)',
                color: '#ffffff',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                border: '2px solid var(--hue-yellow)'
              }}>
                <LogIn size={24} />
              </div>
              <h2 style={{
                fontSize: '1.6rem',
                color: 'var(--hue-purple)',
                fontFamily: 'var(--font-heading)',
                margin: 0
              }}>
                {language === 'en' ? "Sign In / Join Us" : "Đăng Nhập Di Sản"}
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                {language === 'en'
                  ? "Access full features, save points, and redeem physical discounts in Hue."
                  : "Mở khóa toàn bộ tính năng, tích lũy điểm và đổi các voucher tại Huế."}
              </p>
            </div>

            {/* Error Message */}
            {loginError && (
              <div style={{
                background: 'rgba(220, 53, 69, 0.1)',
                color: '#dc3545',
                border: '1px solid rgba(220, 53, 69, 0.2)',
                padding: '10px 14px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                textAlign: 'left'
              }}>
                {loginError}
              </div>
            )}

            {/* Login Providers Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              
              {/* Google OAuth */}
              <button
                disabled={loginLoading}
                onClick={() => handleOAuthLogin('google')}
                style={{
                  background: '#ffffff',
                  color: '#444444',
                  border: '1px solid #dddddd',
                  borderRadius: '30px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  transition: 'background-color 0.2s'
                }}
                className="oauth-btn google"
              >
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.91a8.78 8.78 0 0 0 2.69-6.61z"/>
                  <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.19l-2.91-2.26c-.8.54-1.84.87-3.05.87-2.35 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18z"/>
                  <path fill="#FBBC05" d="M3.96 10.71a5.41 5.41 0 0 1 0-3.42V4.96H.96a9 9 0 0 0 0 8.08l3-2.33z"/>
                  <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35L15 2.05A9 9 0 0 0 .96 4.96l3 2.33c.71-2.13 2.69-3.71 5.04-3.71z"/>
                </svg>
                <span>Google Sign In</span>
              </button>

              {/* Facebook OAuth */}
              <button
                disabled={loginLoading}
                onClick={() => handleOAuthLogin('facebook')}
                style={{
                  background: '#1877F2',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  transition: 'opacity 0.2s'
                }}
                className="oauth-btn facebook"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook Login</span>
              </button>

              {/* Accent divider line */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                margin: '10px 0',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)'
              }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
                <span style={{ padding: '0 10px' }}>{language === 'en' ? "OR EXPLORE DIRECTLY" : "HOẶC KHÁM PHÁ NGAY"}</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
              </div>

              {/* Guest Login */}
              <button
                onClick={handleGuestLogin}
                style={{
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '30px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.2s'
                }}
              >
                <span>{language === 'en' ? "Continue as Guest Explorer" : "Khám phá dưới dạng Khách"}</span>
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
