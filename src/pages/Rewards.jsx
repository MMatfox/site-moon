import React, { useState, useEffect } from 'react';
import { supabase, isSupabaseOffline } from '../supabaseClient';
import { Compass, Gift, Coffee, Home, ShoppingBag, Check } from 'lucide-react';

export default function Rewards({ language, user, currentPoints, setPoints }) {
  const [rewardsList, setRewardsList] = useState([]);
  const [claiming, setClaiming] = useState(null);
  const [claimedVoucher, setClaimedVoucher] = useState(null);

  const vn = language === 'vn' || language === 'sign';

  const vouchers = [
    {
      id: 'homestay',
      title: { vn: "Voucher 20% Homestay Vy Dạ", en: "20% Off Vy Dạ Riverside Homestay" },
      desc: { vn: "Giảm giá đặt phòng lưu trú trải nghiệm nhà vườn Huế bên sông Hương.", en: "Save on authentic garden villa stays near the Perfume River." },
      pointsCost: 300,
      category: 'accomodation',
      icon: Home
    },
    {
      id: 'cafe',
      title: { vn: "Voucher 30% Muối Cafe Trường Tiền", en: "30% Off Trường Tiền Salted Coffee" },
      desc: { vn: "Thưởng thức ly cà phê muối đặc sản chính hiệu xứ Huế mộng mơ.", en: "Experience Hue's original signature salted coffee drinks." },
      pointsCost: 150,
      category: 'cafe',
      icon: Coffee
    },
    {
      id: 'souvenir',
      title: { vn: "Voucher 50.000đ Quà lưu niệm tranh Sình", en: "50k VND Sình Woodblock Souvenir" },
      desc: { vn: "Giảm giá trực tiếp khi mua tranh điệp hoặc hoa giấy Thanh Tiên.", en: "Cash discount for authentic woodblock art and paper lotus flowers." },
      pointsCost: 200,
      category: 'souvenir',
      icon: ShoppingBag
    },
    {
      id: 'tour',
      title: { vn: "Giảm 100.000đ Tour Thuyền rồng Sông Hương", en: "100k VND off Perfume River Dragon Boat Tour" },
      desc: { vn: "Trải nghiệm nghe ca Huế sông Hương và thả đèn hoa đăng.", en: "Unforgettable traditional royal music cruise & lantern floating tour." },
      pointsCost: 400,
      category: 'tour',
      icon: Compass
    }
  ];

  // Fetch claimed rewards from Supabase or localStorage for guest
  useEffect(() => {
    fetchClaimedRewards();
  }, [user]);

  const fetchClaimedRewards = async () => {
    try {
      if (user) {
        if (user.id.startsWith('guest-')) {
          // Guest mode: load guest rewards from localStorage
          const localRewards = localStorage.getItem('hue_craft_guest_rewards');
          setRewardsList(localRewards ? JSON.parse(localRewards) : []);
        } else if (!isSupabaseOffline) {
          // Logged-in user: query database for their own rewards
          const { data, error } = await supabase
            .from('rewards')
            .select('*')
            .eq('user_id', user.id)
            .order('claimed_at', { ascending: false });

          if (data) {
            setRewardsList(data);
          }
        }
      } else {
        // Not logged in: fallback local guest rewards
        const localRewards = localStorage.getItem('hue_craft_guest_rewards');
        setRewardsList(localRewards ? JSON.parse(localRewards) : []);
      }
    } catch (e) {
      console.error("Error fetching claimed rewards: ", e);
    }
  };

  const claimReward = async (voucher) => {
    if (currentPoints < voucher.pointsCost) {
      alert(vn 
        ? `Bạn cần tích lũy thêm ${voucher.pointsCost - currentPoints} điểm bằng cách chơi game hoặc làm đố vui để đổi quà!`
        : `You need ${voucher.pointsCost - currentPoints} more points to claim this voucher!`);
      return;
    }

    setClaiming(voucher.id);
    const mockCode = `HUE-${voucher.id.toUpperCase()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const qrData = `https://huecraftvr.vercel.app/validate?code=${mockCode}`;

    try {
      // Deduct points locally
      setPoints(prev => prev - voucher.pointsCost);

      const record = {
        reward_type: voucher.id,
        discount_code: mockCode,
        qr_code_data: qrData,
        claimed_at: new Date().toISOString()
      };

      const isGuest = !user || user.id.startsWith('guest-');

      if (isGuest || isSupabaseOffline) {
        // Save guest rewards to localStorage
        const localRewards = localStorage.getItem('hue_craft_guest_rewards');
        const currentLocal = localRewards ? JSON.parse(localRewards) : [];
        const newRecord = {
          id: Math.random().toString(36).substr(2, 9),
          ...record,
          user_id: user?.id || null,
          username: user?.user_metadata?.username || 'Guest_Explorer'
        };
        const updated = [newRecord, ...currentLocal];
        localStorage.setItem('hue_craft_guest_rewards', JSON.stringify(updated));
      } else {
        // Logged-in user: save to Supabase database
        const recordToInsert = {
          ...record,
          user_id: user.id,
          username: user.user_metadata?.username || 'Explorer'
        };
        const { error } = await supabase.from('rewards').insert(recordToInsert);
        if (error) throw error;
      }
      
      setClaimedVoucher({ ...voucher, code: mockCode, qrData });
      fetchClaimedRewards();
    } catch (e) {
      console.error("Error saving reward claims: ", e);
      alert(vn 
        ? "Đã xảy ra lỗi khi đổi quà. Vui lòng thử lại sau!" 
        : "An error occurred while claiming. Please try again later!");
    } finally {
      setClaiming(null);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {vn ? "Đổi Quà Tặng Di Sản" : "Heritage Rewards Card"}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
        {vn
          ? "Sử dụng điểm tích lũy được từ trò chơi và thử thách đố vui để quy đổi các voucher giảm giá du lịch thực tế."
          : "Trade your earned cultural points for physical discount vouchers supported by local cafes, homestays, and tour operators."}
      </p>

      {/* Point Balance Header */}
      <div style={{
        background: 'var(--bg-secondary)',
        border: '2px solid var(--hue-yellow)',
        borderRadius: 'var(--border-radius-lg)',
        padding: '20px 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '700px',
        margin: '0 auto 40px',
        boxShadow: '0 8px 20px var(--shadow-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Gift size={32} style={{ color: 'var(--hue-purple)' }} />
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>
              {vn ? "Số dư điểm di sản" : "Current Heritage Points Balance"}
            </span>
            <strong style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>{currentPoints} PTS</strong>
          </div>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '300px', textAlign: 'right' }}>
          {vn 
            ? "Làm đố vui (+50đ mỗi câu đúng) hoặc hoàn thành game mini (+150đ) để tích lũy thêm điểm."
            : "Complete mini-games (+150pts) and quizzes (+50pts/correct) to top up your points."}
        </div>
      </div>

      {/* Rewards Catalog */}
      <h2 style={{ fontSize: '1.6rem', color: 'var(--hue-purple)', marginBottom: '24px' }}>
        {vn ? "Danh mục quà tặng ưu đãi" : "Available Rewards"}
      </h2>
      <div className="grid-cols-2" style={{ marginBottom: '50px' }}>
        {vouchers.map(v => {
          const Icon = v.icon;
          const isEligible = currentPoints >= v.pointsCost;
          const pointsNeeded = v.pointsCost - currentPoints;

          return (
            <div 
              key={v.id} 
              className="imperial-card" 
              style={{
                display: 'flex', 
                gap: '20px', 
                alignItems: 'flex-start',
                opacity: isEligible ? 1 : 0.8
              }}
            >
              <div style={{
                background: isEligible ? 'rgba(111, 66, 193, 0.1)' : 'var(--bg-tertiary)',
                color: isEligible ? 'var(--hue-purple)' : 'var(--text-secondary)',
                padding: '16px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Icon size={28} />
              </div>
              <div style={{ flex: 1, width: '100%' }}>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {vn ? v.title.vn : v.title.en}
                </h3>
                <p style={{ fontSize: '0.85rem', marginBottom: '16px' }}>
                  {vn ? v.desc.vn : v.desc.en}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '10px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <strong style={{ color: 'var(--hue-yellow-dark)', fontSize: '1.1rem' }}>{v.pointsCost} PTS</strong>
                    {isEligible ? (
                      <span style={{
                        background: 'rgba(77, 182, 172, 0.15)',
                        color: '#37968e',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        alignSelf: 'flex-start'
                      }}>
                        ✓ {vn ? "Có thể đổi" : "Available"}
                      </span>
                    ) : (
                      <span style={{
                        background: 'rgba(220, 53, 69, 0.1)',
                        color: '#dc3545',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        alignSelf: 'flex-start'
                      }}>
                        🔒 {vn ? `Cần thêm ${pointsNeeded}đ` : `${pointsNeeded} PTS needed`}
                      </span>
                    )}
                  </div>
                  <button 
                    disabled={claiming === v.id}
                    onClick={() => claimReward(v)}
                    style={{
                      background: isEligible ? 'var(--hue-purple)' : 'var(--bg-tertiary)',
                      color: isEligible ? '#ffffff' : 'var(--text-secondary)',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      cursor: isEligible ? 'pointer' : 'not-allowed',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {claiming === v.id ? 'Claiming...' : (vn ? "Đổi mã" : "Redeem")}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* History of Claims / Active Vouchers */}
      {rewardsList.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--hue-purple)', marginBottom: '24px' }}>
            {vn ? "Lịch sử đổi quà & Mã QR hoạt động" : "My Claimed Vouchers"}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {rewardsList.map(item => {
              const details = vouchers.find(v => v.id === item.reward_type) || vouchers[0];
              const Icon = details.icon;

              return (
                <div 
                  key={item.id}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-md)',
                    padding: '16px 24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '20px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '10px', color: 'var(--hue-purple)' }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>{vn ? details.title.vn : details.title.en}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Code: <code style={{ background: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>{item.discount_code}</code>
                      </span>
                    </div>
                  </div>

                  {/* QR Image Fetching dynamically */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=${encodeURIComponent(item.qr_code_data)}`}
                      alt="QR Code Voucher" 
                      style={{
                        width: '60px',
                        height: '60px',
                        border: '2px solid var(--hue-yellow)',
                        background: '#fff',
                        padding: '2px'
                      }}
                    />
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                      <span>{vn ? "Trình mã QR này" : "Present this QR"}</span>
                      <strong style={{ display: 'block', color: 'var(--hue-turquoise-dark)' }}>{vn ? "✓ Hoạt động" : "✓ Active"}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Claim Success Dialog Popup Modal */}
      {claimedVoucher && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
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
            maxWidth: '400px',
            borderRadius: 'var(--border-radius-lg)',
            padding: '30px',
            textAlign: 'center',
            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
            position: 'relative'
          }}>
            <div style={{
              background: 'rgba(77,182,172,0.1)',
              color: 'var(--hue-turquoise)',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <Check size={32} />
            </div>

            <h3 style={{ color: 'var(--hue-purple)', fontSize: '1.4rem', marginBottom: '8px' }}>
              {vn ? "Đổi Quà Thành Công!" : "Voucher Claimed!"}
            </h3>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {vn
                ? "Lưu lại mã QR dưới đây hoặc chụp ảnh màn hình để đối chiếu khi sử dụng dịch vụ tại Huế."
                : "Present this QR code or screenshot to the merchant in Hue to redeem your discount."}
            </p>

            {/* Main generated QR code */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(claimedVoucher.qrData)}`}
                alt="Claimed Voucher QR Code" 
                style={{
                  border: '4px solid var(--hue-yellow)',
                  padding: '6px',
                  background: '#fff',
                  width: '140px',
                  height: '140px'
                }}
              />
            </div>

            <div style={{ background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '8px', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--text-secondary)' }}>MÃ ƯU ĐÃI</span>
              <strong style={{ fontSize: '1.2rem', color: 'var(--text-primary)', letterSpacing: '1px' }}>{claimedVoucher.code}</strong>
            </div>

            <button className="btn-primary" onClick={() => setClaimedVoucher(null)} style={{ width: '100%', justifyContent: 'center' }}>
              <span>{vn ? "Đóng" : "Close"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
