import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Share2, Heart, Award, Image, Edit3, MessageCircle, HelpCircle } from 'lucide-react';

export default function Community({ language, user }) {
  const [activeTab, setActiveTab] = useState('feed'); // feed, leaderboard, articles
  const [posts, setPosts] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const vn = language === 'vn' || language === 'sign';

  // Cultural Articles Data
  const articles = [
    {
      id: 1,
      title: { vn: "Nghệ thuật nhuộm tre và làm hoa cẩm giang Thanh Tiên", en: "The Shaving & Dyeing secrets of Thanh Tiên Paper Lotuses" },
      excerpt: { vn: "Khám phá quy trình lấy màu từ thực vật tự nhiên để nhuộm nên những cánh hoa sen bất tử.", en: "Discover how masters extract colors from wild magenta leaves and berries to dye paper wings." },
      author: "Nguyễn Văn Huy",
      date: "14/06/2026",
      readTime: "5 min"
    },
    {
      id: 2,
      title: { vn: "Triết lý 16 vành nón lá Phú Cam Huế", en: "The philosophy behind Phú Cam's 16-ring conical hats" },
      excerpt: { vn: "Tại sao nón lá Huế luôn có chính xác 16 vành tre? Tìm hiểu tính toán hình học truyền đời của nghệ nhân.", en: "Why does Hue's conical hat consist of exactly 16 bamboo rings? Let's unveil the geometric magic." },
      author: "Lê Thị Thu",
      date: "09/06/2026",
      readTime: "4 min"
    },
    {
      id: 3,
      title: { vn: "Lịch sử đúc đồng vương triều tại Phường Đúc", en: "Royal Dynastic casting history of Phường Đúc foundry" },
      excerpt: { vn: "Tìm hiểu bí quyết nung đồng thau và tạo khuôn đất sét đúc nên Cửu Đỉnh trước Thế Miếu Đại Nội.", en: "Uncovering the secret clay-molding techniques used to cast the Citadel's giant Nine Urns." },
      author: "Trần Hữu Cảnh",
      date: "28/05/2026",
      readTime: "7 min"
    }
  ];

  // Mock initial feed data if database is empty
  const defaultFeed = [
    {
      id: 'mock-1',
      username: 'HueTraveler_99',
      content: vn ? 'Hôm nay được trải nghiệm tự tay nhuộm cành hoa giấy tại làng Thanh Tiên cực kỳ thú vị! Đầy sắc màu mộc mạc.' : 'We dyed paper lotus stems ourselves at Thanh Tien workshop today! Incredibly beautiful natural colors.',
      image_url: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&q=80&w=400',
      likes: 24,
      created_at: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'mock-2',
      username: 'ArtisanLover',
      content: vn ? 'Mùi thơm của trầm hương làng Thủy Xuân đúng là không lẫn đi đâu được. Vừa đặt chân đến đồi Vọng Cảnh đã nghe thoang thoảng.' : 'The sandalwood smell of Thuy Xuan incense is outstanding. You can smell it the second you arrive at Vong Canh.',
      image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=400',
      likes: 18,
      created_at: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ];

  useEffect(() => {
    fetchPosts();
    fetchLeaderboard();
  }, [activeTab]);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data && data.length > 0) {
        setPosts(data);
      } else {
        // Use default feed mock
        setPosts(defaultFeed);
      }
    } catch (e) {
      console.error(e);
      setPosts(defaultFeed);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      // Gather scores or profiles
      const { data, error } = await supabase
        .from('profiles')
        .select('username, points, avatar_url')
        .order('points', { ascending: false });

      if (data && data.length > 0) {
        setLeaderboard(data);
      } else {
        // Mock leaderboard
        setLeaderboard([
          { username: 'NghệNhânTrẻ_Huế', points: 2400, avatar_url: '🌸' },
          { username: 'Explorer_An', points: 1850, avatar_url: '🧭' },
          { username: 'Linh_Royal', points: 1500, avatar_url: '👑' },
          { username: 'HươngTrầm_Mê', points: 950, avatar_url: '🏮' }
        ]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLike = async (postId) => {
    // Optimistic update
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
    
    // Save to database
    try {
      const post = posts.find(p => p.id === postId);
      if (post && typeof postId === 'number') {
        await supabase
          .from('community_posts')
          .update({ likes: post.likes + 1 })
          .match({ id: postId });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitPost = async (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    setSubmitting(true);
    const nickname = user?.user_metadata?.username || 'Guest_Explorer';

    const newRecord = {
      user_id: user?.id || null,
      username: nickname,
      content: newPostContent,
      image_url: newPostImage || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400',
      likes: 0
    };

    try {
      const { data, error } = await supabase
        .from('community_posts')
        .insert(newRecord)
        .select();

      setNewPostContent('');
      setNewPostImage('');
      fetchPosts();
    } catch (err) {
      // Local fallback
      const mockNew = {
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        ...newRecord
      };
      setPosts(prev => [mockNew, ...prev]);
      setNewPostContent('');
      setNewPostImage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {vn ? "Cộng đồng Hue Craft VR" : "Hue Craft Community"}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
        {vn
          ? "Chia sẻ cảm xúc tham quan, so tài điểm số trên bảng xếp hạng và đọc các bài viết văn hóa đặc sắc."
          : "Share your travels, see player rankings on the leaderboard, and read historical publications."}
      </p>

      {/* Tab Switchers */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '16px',
        marginBottom: '35px'
      }}>
        {[
          { id: 'feed', label: { vn: "Bảng tin chia sẻ", en: "Visitor Feed" } },
          { id: 'leaderboard', label: { vn: "Bảng xếp hạng", en: "Leaderboard" } },
          { id: 'articles', label: { vn: "Bài viết văn hóa", en: "Cultural Articles" } }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? 'var(--hue-purple)' : 'transparent',
              color: activeTab === tab.id ? '#ffffff' : 'var(--text-primary)',
              border: activeTab === tab.id ? 'none' : '1px solid var(--border-color)',
              padding: '8px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              transition: 'var(--transition-smooth)'
            }}
          >
            {vn ? tab.label.vn : tab.label.en}
          </button>
        ))}
      </div>

      {/* Tab 1: Community Feed */}
      {activeTab === 'feed' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }} className="grid-cols-2">
          {/* Post Submission Card */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '24px',
            alignSelf: 'start'
          }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--hue-purple)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Edit3 size={18} />
              <span>{vn ? "Chia sẻ trải nghiệm của bạn" : "Write a Post"}</span>
            </h3>

            <form onSubmit={handleSubmitPost} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <textarea 
                rows="4"
                placeholder={vn ? "Hôm nay bạn đã khám phá được gì thú vị ở Huế?" : "What craft secrets did you learn today?"}
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '12px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  resize: 'none'
                }}
              />

              {/* Photo attachment link placeholder */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {vn ? "Đính kèm link hình ảnh (Unsplash/Imgur)" : "Attach image URL (optional)"}
                </span>
                <input 
                  type="text" 
                  placeholder="https://images.unsplash.com/..." 
                  value={newPostImage}
                  onChange={(e) => setNewPostImage(e.target.value)}
                  style={{
                    background: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    fontFamily: 'var(--font-body)',
                    outline: 'none'
                  }}
                />
              </div>

              <button className="btn-primary" type="submit" disabled={submitting}>
                <span>{vn ? "Đăng bài viết" : "Share Post"}</span>
              </button>
            </form>
          </div>

          {/* Posts Feed list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {posts.map(post => (
              <div 
                key={post.id} 
                className="imperial-card"
                style={{ padding: '20px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--hue-purple)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {post.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.9rem', display: 'block' }}>{post.username}</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '0.95rem', marginBottom: '14px', color: 'var(--text-primary)' }}>
                  {post.content}
                </p>

                {post.image_url && (
                  <img 
                    src={post.image_url} 
                    alt="Community share" 
                    style={{
                      width: '100%',
                      maxHeight: '240px',
                      objectFit: 'cover',
                      borderRadius: 'var(--border-radius-md)',
                      marginBottom: '14px'
                    }}
                  />
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                  <button 
                    onClick={() => handleLike(post.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#dc3545',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: 'bold',
                      fontSize: '0.85rem'
                    }}
                  >
                    <Heart size={16} fill="#dc3545" />
                    <span>{post.likes}</span>
                  </button>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <MessageCircle size={16} />
                    <span>{vn ? "Bình luận" : "Comment"}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: User Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '2px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            overflow: 'hidden',
            boxShadow: '0 8px 25px var(--shadow-color)'
          }}>
            {/* Table Header */}
            <div style={{
              background: 'var(--hue-purple)',
              color: '#ffffff',
              padding: '16px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 'bold'
            }}>
              <span>{vn ? "Hạng / Người tham quan" : "Rank / Explorer"}</span>
              <span>{vn ? "Điểm di sản" : "Heritage Points"}</span>
            </div>

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {leaderboard.map((item, index) => {
                let badge = `${index + 1}`;
                if (index === 0) badge = '🥇';
                if (index === 1) badge = '🥈';
                if (index === 2) badge = '🥉';

                return (
                  <div 
                    key={item.username}
                    style={{
                      padding: '16px 24px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid var(--border-color)',
                      background: index % 2 === 0 ? 'transparent' : 'var(--bg-tertiary)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ fontSize: '1.1rem', width: '30px', fontWeight: 'bold' }}>{badge}</span>
                      <div style={{ fontSize: '1.2rem' }}>{item.avatar_url || '👤'}</div>
                      <strong style={{ fontSize: '0.95rem' }}>{item.username}</strong>
                    </div>
                    <strong style={{ color: 'var(--hue-purple)', fontSize: '1rem' }}>{item.points} PTS</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Cultural Articles */}
      {activeTab === 'articles' && (
        <div className="grid-cols-3">
          {articles.map(art => (
            <div key={art.id} className="imperial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--hue-turquoise-dark)', fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>
                  {art.date} • {art.readTime} {vn ? "đọc" : "read"}
                </span>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '12px', lineHeight: '1.3' }}>
                  {vn ? art.title.vn : art.title.en}
                </h3>
                <p style={{ fontSize: '0.85rem', marginBottom: '20px' }}>
                  {vn ? art.excerpt.vn : art.excerpt.en}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{vn ? "Tác giả" : "By"}: <strong>{art.author}</strong></span>
                <button 
                  onClick={() => alert(vn ? "Tính năng đọc toàn bộ bài viết sẽ sớm ra mắt!" : "Full blog reading feature coming soon!")}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--hue-purple)',
                    fontWeight: 'bold',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <span>{vn ? "Đọc" : "Read"}</span>
                  <Share2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
