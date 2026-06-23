import React, { useState } from 'react';
import VRViewer from '../components/VRViewer';
import { MapPin, User, Compass, History, BookOpen, Rotate3d, PlayCircle } from 'lucide-react';

export default function Villages({ language, signLanguage }) {
  const villagesData = [
    {
      id: 'sinh',
      name: { vn: "Làng tranh dân gian Sình", en: "Sình Woodblock Painting Village" },
      history: {
        vn: "Xuất hiện vào khoảng thế kỷ 15, tranh Sình gắn liền với tín ngưỡng thờ cúng của người dân xứ Huế. Đây là dòng tranh đồ thế phục vụ lễ lộc cầu an, xua đuổi tà ma.",
        en: "Originating in the 15th century, Sình paintings are closely linked to the folk beliefs of Hue's residents. These woodblock prints are primarily utilized in protective ancestral rituals and prayer ceremonies."
      },
      stories: {
        vn: "Giấy in tranh Sình được làm từ vỏ sò điệp nghiền mịn trộn với hồ, quét lên giấy mộc. Bản khắc bằng gỗ mít chạm trổ tinh xảo, sau khi in đen người nghệ nhân sẽ tô các màu tự nhiên tự làm bằng tay.",
        en: "Sình paper is coated with scallop shell powder mixed with rice glue. Wooden printing blocks are carved from jackfruit wood, and colors are hand-painted using natural inks extracted from local plants and minerals."
      },
      artisan: {
        vn: "Nghệ nhân Kỳ Hữu Phước - Người lưu giữ và phục dựng thành công các bản khắc cổ có tuổi đời hàng trăm năm.",
        en: "Artisan Kỳ Hữu Phước - A legendary master who preserved and recreated ancient woodblocks dating back hundreds of years."
      },
      mapCoords: "16.4862° N, 107.6322° E (Phú Vang, Thừa Thiên Huế)",
      // Authentic woodblock painting / colors drying
      panoramaUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "8N8R3xK7a6g",
      hotspots: [
        { id: 'woodblock', x: 45, y: 55, label: "Bản khắc gỗ cổ" },
        { id: 'colors', x: 120, y: 65, label: "Màu chiết xuất tự nhiên" },
        { id: 'drying', x: 230, y: 40, label: "Sân phơi tranh giấy điệp" }
      ],
      modelType: 'painting'
    },
    {
      id: 'thanh-tien',
      name: { vn: "Làng hoa giấy Thanh Tiên", en: "Thanh Tiên Paper Flower Village" },
      history: {
        vn: "Làng nghề có lịch sử hơn 300 năm, ra đời nhằm phục vụ việc thờ cúng trong những ngày Tết cổ truyền tại Huế, nơi khí hậu khắc nghiệt khiến hoa tươi khó nở vào mùa lạnh.",
        en: "Established over 300 years ago, this village crafted artificial paper flowers to decorate home altars during the cold lunar New Year when real flowers couldn't bloom due to harsh winter weather."
      },
      stories: {
        vn: "Người dân Thanh Tiên dùng các thanh tre chẻ mỏng làm cành, nhuộm giấy thủ công bằng các loại lá, quả tự nhiên như lá cẩm, quả mồng tơi để tạo màu rực rỡ không phai.",
        en: "Artisans use split bamboo sticks as stems and dye paper sheets with natural extracts like magenta leaves and wild berries to achieve brilliant colors that last for years without fading."
      },
      artisan: {
        vn: "Nghệ nhân Thân Văn Huy - Người tiên phong phục dựng dòng hoa sen giấy nổi tiếng của Huế.",
        en: "Artisan Thân Văn Huy - The pioneer who successfully revived the iconic Hue paper lotus craft."
      },
      mapCoords: "16.4950° N, 107.6250° E (Phú Vang, Thừa Thiên Huế)",
      // Authentic colorful paper flowers
      panoramaUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "BmfuAAyDV4Y",
      hotspots: [
        { id: 'lotus', x: 80, y: 50, label: "Bình sen giấy khổng lồ" },
        { id: 'bamboo', x: 180, y: 70, label: "Góc chẻ tre làm cành" }
      ],
      modelType: 'flower'
    },
    {
      id: 'thuy-xuan',
      name: { vn: "Làng hương Thủy Xuân", en: "Thủy Xuân Incense Village" },
      history: {
        vn: "Làng hương đã tồn tại hơn 700 năm dưới chân đồi Vọng Cảnh, cung cấp các loại hương trầm thơm ngát cho cung đình nhà Nguyễn và người dân Huế.",
        en: "Located at the foot of Vọng Cảnh Hill, Thủy Xuân has produced aromatic incense for over 700 years, serving the Nguyen Dynasty imperial courts and local shrines."
      },
      stories: {
        vn: "Hương Thủy Xuân nổi tiếng vì chân nhang có nhiều màu như đỏ, tím, vàng, xanh, chụm lại như những bông hoa. Bột hương được trộn tỉ mỉ từ quế, thảo quả và trầm hương nguyên chất.",
        en: "Thủy Xuân is famous for its vibrant incense sticks dyed in red, yellow, green, and purple, arranged like blooming flower bouquets. The powder combines pure sandalwood, cinnamon, and pine."
      },
      artisan: {
        vn: "Mệ Tuyết - Nổi tiếng với nụ cười hiền hậu đón tiếp du khách và tấm lòng thiện nguyện làm từ thiện.",
        en: "Mệ Tuyết - Renowned for her heartwarming hospitality to travelers and dedication to charity work."
      },
      mapCoords: "16.4442° N, 107.5684° E (Huyền Trân Công Chúa, TP Huế)",
      // Authentic colorful incense bouquets drying
      panoramaUrl: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "t7z6mHw9_8w",
      hotspots: [
        { id: 'bouquets', x: 60, y: 60, label: "Khu vực phơi chân hương sắc màu" },
        { id: 'powder', x: 150, y: 70, label: "Cối nghiền bột quế, trầm" },
        { id: 'table', x: 250, y: 55, label: "Bàn se hương thủ công" }
      ],
      modelType: 'incense'
    },
    {
      id: 'phu-cam',
      name: { vn: "Làng nón lá Phú Cam", en: "Phú Cam Conical Hat Village" },
      history: {
        vn: "Làng Phú Cam nằm ngay trung tâm thành phố Huế, nổi tiếng từ xưa với những chiếc nón lá thanh mảnh, nhẹ và bền, biểu tượng dịu dàng của người con gái Huế.",
        en: "Located in the heart of Hue, Phú Cam is celebrated for its lightweight, elegant, and durable conical hats (Nón Lá), which have symbolized Hue's poetic charm for centuries."
      },
      stories: {
        vn: "Nón Phú Cam sử dụng lá cơi non được sấy trắng, khâu tay bằng các đường kim đều tăm tắp qua 16 vành tre tròn trịa, đôi khi có lót tranh phong cảnh hoặc thơ bên trong (nón bài thơ).",
        en: "Phú Cam hats use young green palm leaves processed to ivory white, hand-stitched over 16 circular bamboo rings. Some hats contain hidden verses or silhouettes visible under sunlight."
      },
      artisan: {
        vn: "Nghệ nhân Nguyễn Bá Thành - Bậc thầy khâu nón bài thơ thủ công tinh xảo.",
        en: "Artisan Nguyễn Bá Thành - A grand master of crafting fine custom 'poem-inscribed' conical hats."
      },
      mapCoords: "16.4580° N, 107.5920° E (Phường Phước Vĩnh, TP Huế)",
      // Authentic conical hat weaving
      panoramaUrl: "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "y9-T4tC_j4g",
      hotspots: [
        { id: 'frame', x: 100, y: 50, label: "Khung tre 16 vành nón" },
        { id: 'sewing', x: 210, y: 65, label: "Công đoạn khâu cước nón" }
      ],
      modelType: 'hat'
    },
    {
      id: 'phuong-duc',
      name: { vn: "Làng đúc đồng Phường Đúc", en: "Phường Đúc Bronze Casting Village" },
      history: {
        vn: "Làng nghề được hình thành từ thời chúa Nguyễn ở thế kỷ 17, chịu trách nhiệm đúc binh khí, tiền tệ và các đồ đồng ngự dụng cho triều đình.",
        en: "Founded in the 17th century during the Nguyen Lords era, this village cast royal weapons, coins, and grand bronze monuments for the imperial dynasty."
      },
      stories: {
        vn: "Các tác phẩm nổi tiếng như chín đỉnh đồng đặt trước Thế Miếu hay Đại Hồng Chung chùa Thiên Mụ đều được đúc từ kỹ thuật nung chảy đồng đỏ pha đồng thau ở nhiệt độ hàng nghìn độ C.",
        en: "Historic relics like the Nine Dynastic Urns in the Citadel and the giant bell of Thiên Mụ Pagoda were cast here using secrets of smelting red and yellow copper in massive wood furnaces."
      },
      artisan: {
        vn: "Nghệ nhân Nguyễn Văn Sính - Người đúc thành công quả đại hồng chung nặng hàng chục tấn.",
        en: "Artisan Nguyễn Văn Sính - Master founder who successfully cast grand bells weighing several tons."
      },
      mapCoords: "16.4522° N, 107.5542° E (Phường Thủy Biều, TP Huế)",
      // Authentic molten bronze furnace
      panoramaUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "kU_eW_Gq09s",
      hotspots: [
        { id: 'furnace', x: 130, y: 45, label: "Lò nung đồng đỏ" },
        { id: 'mold', x: 260, y: 60, label: "Khuôn đất sét đúc đỉnh đồng" }
      ],
      modelType: 'bronze'
    },
    {
      id: 'bao-la',
      name: { vn: "Làng đan lát tre Bao La", en: "Bao La Bamboo Weaving Village" },
      history: {
        vn: "Làng Bao La hình thành từ thời Lê trung hưng, nổi danh nhờ chế tác các loại vật dụng sinh hoạt gần gũi bằng tre trúc tự nhiên có độ bền chắc vượt trội.",
        en: "Dating back to the Le Dynasty, Bao La developed using the abundance of high-quality local bamboo to weave practical, highly durable household and farming utensils."
      },
      stories: {
        vn: "Tre được chọn phải là loại tre già, dẻo dai. Sợi lạt được chẻ mỏng đều, luộc nước vôi phòng mối mọt rồi đan kết tỉ mỉ thành rổ, thúng, mẹt, chụp đèn mỹ nghệ xuất khẩu.",
        en: "Only matured, flexible bamboo rods are selected. Strips are chiseled thinly, treated with lime water against termites, and woven into intricate patterns for lanterns, baskets, and wall art."
      },
      artisan: {
        vn: "Nghệ nhân Võ Chức - Bậc thầy thiết kế các dòng đèn lồng tre nghệ thuật phục vụ lễ hội.",
        en: "Artisan Võ Chức - Pioneer of artistic bamboo lamp designs for hotels and national festivals."
      },
      mapCoords: "16.5702° N, 107.5450° E (Quảng Điền, Thừa Thiên Huế)",
      // Woven bamboo lantern crafts
      panoramaUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200",
      youtubeId: "y9-T4tC_j4g",
      hotspots: [
        { id: 'strips', x: 50, y: 70, label: "Khu vực phơi sợi lạt giang" },
        { id: 'weaving', x: 170, y: 55, label: "Cận cảnh đan mê rổ tre" }
      ],
      modelType: 'bamboo'
    }
  ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('history'); // history, artisan, video, map
  const [modelRotation, setModelRotation] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const currentVillage = villagesData[selectedIdx];
  const vn = language === 'vn' || language === 'sign';

  const rotateModel = () => {
    setModelRotation(prev => (prev + 45) % 360);
  };

  const handleHotspotClick = (spot) => {
    setActiveHotspot(spot);
  };

  // Coordinates data for the interactive SVG Map of Hue
  const mapPins = [
    { id: 'sinh', idx: 0, x: 235, y: 55, name: { vn: "Làng Sình", en: "Sình" } },
    { id: 'thanh-tien', idx: 1, x: 195, y: 63, name: { vn: "Thanh Tiên", en: "Thanh Tiên" } },
    { id: 'thuy-xuan', idx: 2, x: 75, y: 115, name: { vn: "Thủy Xuân", en: "Thủy Xuân" } },
    { id: 'phu-cam', idx: 3, x: 135, y: 110, name: { vn: "Phú Cam", en: "Phú Cam" } },
    { id: 'phuong-duc', idx: 4, x: 50, y: 92, name: { vn: "Phường Đúc", en: "Phường Đúc" } },
    { id: 'bao-la', idx: 5, x: 155, y: 25, name: { vn: "Bao La", en: "Bao La" } }
  ];

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <h1 style={{ 
        textAlign: 'center', 
        fontSize: '2.5rem', 
        color: 'var(--hue-purple)', 
        marginBottom: '10px'
      }}>
        {vn ? "Khám phá các làng nghề truyền thống" : "Explore Traditional Villages"}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 30px', color: 'var(--text-secondary)' }}>
        {vn 
          ? "Tìm hiểu lịch sử, kết nối nghệ nhân và tham quan xưởng chế tác bằng thực tế ảo." 
          : "Discover historical origins, interact with local artisans, and view workshops in virtual reality."}
      </p>

      {/* 1. Interactive SVG Map of Hue */}
      <div className="imperial-card" style={{ maxWidth: '800px', margin: '0 auto 30px', padding: '16px', overflow: 'hidden' }}>
        <h3 style={{ fontSize: '1.05rem', color: 'var(--hue-purple)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Compass size={18} className="animated-spin-slow" />
          <span>{vn ? "Bản đồ làng nghề Thừa Thiên Huế (Tương tác)" : "Interactive Craft Villages Map of Hue"}</span>
        </h3>
        
        <div style={{
          width: '100%',
          height: '240px',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Custom vector representation of Hue */}
          <svg viewBox="0 0 300 150" style={{ width: '100%', height: '100%', maxHeight: '240px' }}>
            {/* Perfume River flowing */}
            <path 
              d="M 10 135 Q 70 120 110 90 T 190 65 T 290 40" 
              fill="none" 
              stroke="rgba(77, 182, 172, 0.4)" 
              strokeWidth="15" 
              strokeLinecap="round" 
            />
            {/* Central Citadel polygon */}
            <rect 
              x="105" 
              y="60" 
              width="24" 
              height="24" 
              fill="none" 
              stroke="var(--hue-yellow)" 
              strokeWidth="2.5" 
              rx="2" 
            />
            {/* Citadel center symbol */}
            <circle cx="117" cy="72" r="3" fill="var(--hue-yellow)" />
            <text x="117" y="55" fontSize="7" fontWeight="bold" fill="var(--text-primary)" textAnchor="middle">
              {vn ? "Kinh thành Huế" : "Hue Citadel"}
            </text>

            {/* Clickable pins */}
            {mapPins.map(pin => {
              const isSelected = selectedIdx === pin.idx;
              return (
                <g 
                  key={pin.id}
                  onClick={() => {
                    setSelectedIdx(pin.idx);
                    setActiveTab('history');
                    setActiveHotspot(null);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Outer glowing pulse */}
                  <circle 
                    cx={pin.x} 
                    cy={pin.y} 
                    r={isSelected ? 10 : 7} 
                    fill="none" 
                    stroke={isSelected ? 'var(--hue-yellow)' : 'var(--hue-purple)'} 
                    strokeWidth="1.5"
                    opacity={isSelected ? 0.9 : 0.4}
                  />
                  {/* Core Pin */}
                  <circle 
                    cx={pin.x} 
                    cy={pin.y} 
                    r={isSelected ? 5 : 3.5} 
                    fill={isSelected ? 'var(--hue-yellow)' : 'var(--hue-purple)'} 
                    stroke="#ffffff" 
                    strokeWidth="1"
                  />
                  {/* Text label details */}
                  <text 
                    x={pin.x} 
                    y={pin.y + 16} 
                    fontSize="6" 
                    fontWeight={isSelected ? "bold" : "normal"}
                    fill={isSelected ? 'var(--hue-purple-light)' : 'var(--text-secondary)'} 
                    textAnchor="middle"
                  >
                    {vn ? pin.name.vn : pin.name.en}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Grid Layout: Left sidebar selection, Right content viewer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="villages-layout">
        {/* Village Selection Buttons */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--border-color)'
        }}>
          {villagesData.map((v, idx) => (
            <button
              key={v.id}
              onClick={() => {
                setSelectedIdx(idx);
                setActiveTab('history');
                setActiveHotspot(null);
              }}
              style={{
                background: selectedIdx === idx ? 'var(--hue-purple)' : 'var(--bg-secondary)',
                color: selectedIdx === idx ? '#ffffff' : 'var(--text-primary)',
                border: selectedIdx === idx ? 'none' : '1px solid var(--border-color)',
                padding: '10px 18px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                transition: 'var(--transition-smooth)'
              }}
            >
              {vn ? v.name.vn : v.name.en}
            </button>
          ))}
        </div>

        {/* Main Content Pane */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '30px'
        }} className="village-content-grid">
          
          {/* Panoramic VR Tour Window (Always on top for good presence) */}
          <div>
            <VRViewer 
              villageId={currentVillage.id}
              villageName={vn ? currentVillage.name.vn : currentVillage.name.en}
              panoramaUrl={currentVillage.panoramaUrl}
              hotspots={currentVillage.hotspots}
              onHotspotClick={handleHotspotClick}
              language={language}
            />

            {/* Hotspot details modal if clicked */}
            {activeHotspot && (
              <div style={{
                marginTop: '15px',
                background: 'var(--bg-secondary)',
                border: '2px solid var(--hue-yellow)',
                borderRadius: 'var(--border-radius-md)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 8px 20px var(--shadow-color)'
              }}>
                <div>
                  <h4 style={{ color: 'var(--hue-purple)', margin: '0 0 6px', fontSize: '1.1rem' }}>
                    🔍 {activeHotspot.label}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    {vn 
                      ? `Hình ảnh chi tiết và thuyết minh cụ thể về '${activeHotspot.label}' tại làng nghề.`
                      : `Detailed close-up and structural analysis of '${activeHotspot.label}' inside this craft village.`}
                  </p>
                </div>
                <button 
                  onClick={() => setActiveHotspot(null)}
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: 600
                  }}
                >
                  {vn ? "Đóng" : "Close"}
                </button>
              </div>
            )}
          </div>

          {/* Details / Interactive 3D Model Section */}
          <div className="grid-cols-2" style={{ gap: '30px' }}>
            
            {/* Left side: Information Tab controls */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-lg)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              <div style={{ display: 'flex', gap: '6px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', overflowX: 'auto' }}>
                {/* Information tab navigation buttons */}
                {['history', 'artisan', 'video', 'map'].map(t => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    style={{
                      background: activeTab === t ? 'var(--hue-yellow)' : 'transparent',
                      color: activeTab === t ? '#121016' : 'var(--text-primary)',
                      border: 'none',
                      padding: '6px 10px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {t === 'history' ? (vn ? 'Lịch sử' : 'Story') : t === 'artisan' ? (vn ? 'Nghệ nhân' : 'Artisans') : t === 'video' ? (vn ? 'Video' : 'Video') : (vn ? 'Bản đồ' : 'Map')}
                  </button>
                ))}
              </div>

              {activeTab === 'history' && (
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                    <History size={20} style={{ color: 'var(--hue-purple)', flexShrink: 0 }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{vn ? 'Nguồn gốc lịch sử' : 'History & Origin'}</h3>
                  </div>
                  <p style={{ fontSize: '0.95rem', marginBottom: '16px' }}>{vn ? currentVillage.history.vn : currentVillage.history.en}</p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <BookOpen size={20} style={{ color: 'var(--hue-turquoise)', flexShrink: 0 }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{vn ? 'Giá trị văn hóa' : 'Cultural Value'}</h3>
                  </div>
                  <p style={{ fontSize: '0.95rem', marginTop: '10px' }}>{vn ? currentVillage.stories.vn : currentVillage.stories.en}</p>
                </div>
              )}

              {activeTab === 'artisan' && (
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                    <User size={20} style={{ color: 'var(--hue-purple)', flexShrink: 0 }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{vn ? 'Nghệ nhân tiêu biểu' : 'Honored Masters'}</h3>
                  </div>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{vn ? currentVillage.artisan.vn : currentVillage.artisan.en}</p>
                  <div style={{
                    marginTop: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    background: 'var(--bg-tertiary)',
                    borderRadius: 'var(--border-radius-md)'
                  }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--hue-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem' }}>👵</div>
                    <div>
                      <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--text-secondary)' }}>
                        {vn ? "Bảo tồn di sản phi vật thể" : "Intangible Heritage Safeguard"}
                      </span>
                      <strong style={{ fontSize: '0.85rem' }}>
                        {vn ? "Trao truyền tinh hoa làng nghề" : "Passing Down Mastery Traditions"}
                      </strong>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'video' && (
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                    <PlayCircle size={20} style={{ color: 'var(--hue-purple)', flexShrink: 0 }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>
                      {vn ? "Thuyết minh & Quy trình chế tác" : "Craft Video Presentation"}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
                    {vn 
                      ? `Xem đoạn phim ngắn giới thiệu quy trình làm nghề cổ truyền tại ${currentVillage.name.vn}.`
                      : `Watch the video guide detailing the traditional craft workflow inside ${currentVillage.name.en}.`}
                  </p>
                  
                  {/* Real Youtube Video Embed specific to this village */}
                  <div style={{
                    position: 'relative',
                    paddingTop: '56.25%',
                    background: '#000',
                    borderRadius: 'var(--border-radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-color)'
                  }}>
                    <iframe 
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                      src={`https://www.youtube.com/embed/${currentVillage.youtubeId}`}
                      title={`${currentVillage.name.en} Documentary`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>

                    {/* Floating Sign language overlay inside the video */}
                    {signLanguage && (
                      <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        right: '10px',
                        width: '100px',
                        height: '75px',
                        background: '#111',
                        border: '2px solid var(--hue-yellow)',
                        borderRadius: '6px',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        overflow: 'hidden'
                      }} className="perfume-river-wave">
                        <div style={{ textAlign: 'center', color: '#fff', fontSize: '0.55rem', padding: '2px' }}>
                          <div style={{ fontSize: '1rem', marginBottom: '1px' }}>🖐️</div>
                          <strong style={{ display: 'block' }}>VSL</strong>
                          <span style={{ opacity: 0.8 }}>[Interpreter]</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'map' && (
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                    <MapPin size={20} style={{ color: 'var(--hue-purple)', flexShrink: 0 }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{vn ? 'Địa giới hành chính' : 'Directions & Location'}</h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>{currentVillage.mapCoords}</p>
                  
                  {/* Mock map container */}
                  <div style={{
                    height: '160px',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      width: '120%',
                      height: '24px',
                      background: 'rgba(77, 182, 172, 0.4)',
                      transform: 'rotate(-25deg)',
                      top: '70px',
                      left: '-20px'
                    }} />
                    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '6px' }}>
                      <Compass size={18} className="animated-spin-slow" style={{ color: 'var(--hue-purple)' }} />
                      <strong style={{ fontSize: '0.8rem' }}>{vn ? 'Bản đồ khu vực sông Hương' : 'Perfume River Basin Map'}</strong>
                    </div>
                    <div style={{
                      position: 'absolute',
                      top: '60px',
                      left: '60%',
                      background: 'var(--hue-yellow)',
                      color: '#000',
                      padding: '4px 8px',
                      borderRadius: '10px',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                    }}>
                      📍 {vn ? currentVillage.name.vn : 'Here'}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right side: Interactive Simulated 3D Model viewer */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-lg)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '320px',
              position: 'relative'
            }}>
              <span style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <Rotate3d size={14} />
                <span>{vn ? "Mô hình 3D tương tác" : "Interactive 3D Model"}</span>
              </span>

              {/* 3D Model Object Simulation (HTML/CSS animations representing craft objects) */}
              <div 
                onClick={rotateModel}
                style={{
                  width: '200px',
                  height: '200px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  perspective: '600px',
                  margin: '20px 0'
                }}
              >
                {currentVillage.modelType === 'painting' && (
                  <div style={{
                    width: '140px',
                    height: '180px',
                    background: 'var(--hue-ivory-dark)',
                    border: '8px solid var(--hue-purple)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                    transform: `rotateY(${modelRotation}deg)`,
                    transition: 'transform 0.8s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {/* Simulated woodblock ink print */}
                    <div style={{ border: '2px solid #000', margin: '10px', height: 'calc(100% - 20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '2.5rem' }}>🏮</span>
                      <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#000' }}>SINH VILLAGE</span>
                    </div>
                  </div>
                )}

                {currentVillage.modelType === 'flower' && (
                  <div style={{
                    width: '40px',
                    height: '160px',
                    background: '#8d6e63',
                    transform: `rotateY(${modelRotation}deg) rotateZ(5deg)`,
                    transition: 'transform 0.8s ease',
                    position: 'relative',
                    borderRadius: '4px'
                  }}>
                    {/* Paper flower petals */}
                    <div style={{ position: 'absolute', top: '-25px', left: '-20px', width: '80px', height: '40px', background: 'var(--hue-purple)', borderRadius: '50% 50% 0 0' }} />
                    <div style={{ position: 'absolute', top: '10px', left: '-15px', width: '70px', height: '35px', background: 'var(--hue-yellow)', borderRadius: '50% 50% 0 0' }} />
                    <div style={{ position: 'absolute', top: '45px', left: '-10px', width: '60px', height: '30px', background: 'var(--hue-turquoise)', borderRadius: '50% 50% 0 0' }} />
                  </div>
                )}

                {currentVillage.modelType === 'incense' && (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    transform: `rotateY(${modelRotation}deg)`,
                    transition: 'transform 0.8s ease'
                  }}>
                    {/* Bunch of incense bouquets */}
                    <div style={{ display: 'flex', gap: '3px', marginBottom: '-5px' }}>
                      <div style={{ width: '4px', height: '110px', background: 'var(--hue-purple)' }} />
                      <div style={{ width: '4px', height: '120px', background: 'var(--hue-yellow)' }} />
                      <div style={{ width: '4px', height: '115px', background: 'var(--hue-turquoise)' }} />
                      <div style={{ width: '4px', height: '125px', background: 'red' }} />
                      <div style={{ width: '4px', height: '110px', background: 'var(--hue-yellow-dark)' }} />
                    </div>
                    {/* Incense bowl holder */}
                    <div style={{ width: '50px', height: '35px', background: '#3e2723', borderRadius: '0 0 20px 20px', border: '2px solid var(--hue-yellow)' }} />
                  </div>
                )}

                {currentVillage.modelType === 'hat' && (
                  <div style={{
                    width: '0',
                    height: '0',
                    borderLeft: '100px solid transparent',
                    borderRight: '100px solid transparent',
                    borderBottom: '120px solid var(--hue-ivory-dark)',
                    transform: `rotateY(${modelRotation}deg)`,
                    transition: 'transform 0.8s ease',
                    position: 'relative'
                  }}>
                    {/* Hat rings stripes */}
                    <div style={{ position: 'absolute', bottom: '20px', left: '-80px', width: '160px', height: '2px', background: 'rgba(0,0,0,0.15)' }} />
                    <div style={{ position: 'absolute', bottom: '50px', left: '-55px', width: '110px', height: '2px', background: 'rgba(0,0,0,0.15)' }} />
                    <div style={{ position: 'absolute', bottom: '80px', left: '-30px', width: '60px', height: '2px', background: 'rgba(0,0,0,0.15)' }} />
                  </div>
                )}

                {currentVillage.modelType === 'bronze' && (
                  <div style={{
                    width: '120px',
                    height: '140px',
                    background: '#8d6e63',
                    border: '5px solid #5d4037',
                    borderRadius: '20px 20px 50% 50%',
                    transform: `rotateY(${modelRotation}deg)`,
                    transition: 'transform 0.8s ease',
                    position: 'relative',
                    boxShadow: '0 8px 15px rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{ width: '80px', height: '10px', background: 'var(--hue-yellow)', borderRadius: '10px', position: 'absolute', top: '15px' }} />
                    <span style={{ fontSize: '1.5rem' }}>🏺</span>
                  </div>
                )}

                {currentVillage.modelType === 'bamboo' && (
                  <div style={{
                    width: '130px',
                    height: '130px',
                    border: '6px dashed var(--hue-yellow-dark)',
                    borderRadius: '50%',
                    transform: `rotateY(${modelRotation}deg)`,
                    transition: 'transform 0.8s ease',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(244,197,66,0.05)'
                  }}>
                    <div style={{ width: '90px', height: '90px', border: '3px solid var(--hue-purple)', borderRadius: '50%' }} />
                    <span style={{ fontSize: '2rem' }}>🧺</span>
                  </div>
                )}
              </div>

              <button 
                onClick={rotateModel}
                style={{
                  background: 'var(--hue-purple)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '6px 16px',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>{vn ? "Xoay mô hình" : "Rotate Object"}</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
