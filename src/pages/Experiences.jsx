import React, { useState, useEffect, useRef } from 'react';
import { Palette, Award, RotateCcw, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

// --- GAME 1: SÌNH VILLAGE COLORING ---
function SinhColoringGame({ vn, awardPoints }) {
  const [selectedColor, setSelectedColor] = useState('#6F42C1');
  const [fillColors, setFillColors] = useState({
    bg: '#F8F5F0',
    lotus: '#ece9e2',
    leafL: '#ece9e2',
    leafR: '#ece9e2',
    stem: '#ece9e2',
    sun: '#ece9e2'
  });

  const palette = ['#6F42C1', '#F4C542', '#4DB6AC', '#dc3545', '#2e7d32', '#121016', '#F8F5F0'];

  const handleFill = (part) => {
    setFillColors(prev => ({ ...prev, [part]: selectedColor }));
  };

  const checkFinished = () => {
    const defaultColor = '#ece9e2';
    const parts = ['lotus', 'leafL', 'leafR', 'stem', 'sun'];
    const finished = parts.every(part => fillColors[part] !== defaultColor);
    
    if (finished) {
      awardPoints(150);
    } else {
      alert(vn ? "Vui lòng tô màu tất cả các phần để hoàn thành tranh!" : "Please fill in all the parts to complete the print!");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <p style={{ textAlign: 'center', fontSize: '0.95rem' }}>
        {vn 
          ? "Chọn màu sắc bên dưới và nhấp chuột vào các khu vực để tô màu tranh giấy điệp cổ truyền."
          : "Select a color and tap the SVG shapes to paint the traditional woodblock print."}
      </p>

      {/* Dynamic Color Palette */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        {palette.map(color => (
          <button
            key={color}
            onClick={() => setSelectedColor(color)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: color,
              border: selectedColor === color ? '3px solid var(--text-primary)' : '1px solid var(--border-color)',
              cursor: 'pointer',
              transform: selectedColor === color ? 'scale(1.15)' : 'none',
              transition: 'transform 0.15s ease'
            }}
          />
        ))}
      </div>

      {/* SVG Woodblock print */}
      <div style={{
        width: '260px',
        height: '320px',
        background: fillColors.bg,
        border: '10px double var(--hue-purple)',
        padding: '10px',
        boxShadow: '0 8px 25px var(--shadow-color)'
      }}>
        <svg viewBox="0 0 100 120" style={{ width: '100%', height: '100%' }}>
          <rect width="100" height="120" fill="none" />

          {/* Sun in background */}
          <circle 
            cx="50" cy="30" r="15" 
            fill={fillColors.sun} 
            stroke="#121016" strokeWidth="1.5"
            onClick={() => handleFill('sun')}
            style={{ cursor: 'pointer' }}
          />

          {/* Lotus Stem */}
          <path 
            d="M 50 110 L 50 65" 
            stroke="#121016" strokeWidth="2.5"
            fill="none"
            onClick={() => handleFill('stem')}
            style={{ cursor: 'pointer' }}
          />

          {/* Left Leaf */}
          <path 
            d="M 50 85 C 30 85, 20 70, 40 65 C 45 72, 48 80, 50 85 Z" 
            fill={fillColors.leafL} 
            stroke="#121016" strokeWidth="1.5"
            onClick={() => handleFill('leafL')}
            style={{ cursor: 'pointer' }}
          />

          {/* Right Leaf */}
          <path 
            d="M 50 90 C 70 90, 80 75, 60 70 C 55 77, 52 85, 50 90 Z" 
            fill={fillColors.leafR} 
            stroke="#121016" strokeWidth="1.5"
            onClick={() => handleFill('leafR')}
            style={{ cursor: 'pointer' }}
          />

          {/* Lotus Flower */}
          <path 
            d="M 50 65 C 35 55, 30 35, 50 45 C 70 35, 65 55, 50 65 Z" 
            fill={fillColors.lotus} 
            stroke="#121016" strokeWidth="1.5"
            onClick={() => handleFill('lotus')}
            style={{ cursor: 'pointer' }}
          />
          
          <rect x="2" y="2" width="96" height="116" fill="none" stroke="#121016" strokeWidth="0.5" />
        </svg>
      </div>

      <button className="btn-primary" onClick={checkFinished}>
        <span>{vn ? "Hoàn thành tác phẩm" : "Finish Print"}</span>
      </button>
    </div>
  );
}

// --- GAME 2: THANH TIÊN PAPER FLOWERS SORTING ---
function FlowerSortingGame({ vn, awardPoints }) {
  const correctSteps = [
    { id: 'bamboo', text: { vn: "Chẻ và vót tre làm cành hoa dẻo dai", en: "Split and shave flexible bamboo stems" } },
    { id: 'dye', text: { vn: "Nhuộm giấy thủ công bằng lá cây cẩm và quả rừng", en: "Dye paper sheets using natural forest extracts" } },
    { id: 'cut', text: { vn: "Cắt xếp các lớp cánh hoa dạng rẻ quạt", en: "Pleat and cut colorful paper petals" } },
    { id: 'assemble', text: { vn: "Khâu gắn nhị hoa và quấn cánh vào cành tre", en: "Bind inner stamens and wrap petals onto stems" } },
    { id: 'pot', text: { vn: "Cắm chùm hoa vào thân tre hình quả dứa", en: "Arrange completed flowers in the straw stand" } }
  ];

  const [steps, setSteps] = useState([
    correctSteps[3],
    correctSteps[0],
    correctSteps[4],
    correctSteps[1],
    correctSteps[2]
  ]);

  const moveStep = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= steps.length) return;
    const updated = [...steps];
    const [removed] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, removed);
    setSteps(updated);
  };

  const verifySequence = () => {
    const isCorrect = steps.every((step, index) => step.id === correctSteps[index].id);
    if (isCorrect) {
      awardPoints(200);
    } else {
      alert(vn ? "Thứ tự chưa chính xác. Hãy sắp xếp lại các bước nhé!" : "The sequence is not correct. Try swapping the steps!");
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '460px', margin: '0 auto' }}>
      <p style={{ textAlign: 'center', fontSize: '0.95rem', marginBottom: '20px' }}>
        {vn 
          ? "Di chuyển các bước dưới đây lên/xuống để tạo nên quy trình làm hoa giấy đúng truyền thống."
          : "Arrange the tasks below in chronological order to complete the paper flower assembly."}
      </p>

      <div className="steps-container">
        {steps.map((step, idx) => (
          <div 
            key={step.id} 
            className="step-card"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              padding: '10px 16px',
              borderRadius: '12px'
            }}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{
                background: 'var(--hue-purple)',
                color: '#ffffff',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}>
                {idx + 1}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                {vn ? step.text.vn : step.text.en}
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <button 
                onClick={() => moveStep(idx, idx - 1)} 
                disabled={idx === 0}
                style={{ opacity: idx === 0 ? 0.3 : 1, cursor: 'pointer', background: 'none', border: 'none', fontSize: '0.8rem', color: 'var(--text-primary)' }}
              >
                ▲
              </button>
              <button 
                onClick={() => moveStep(idx, idx + 1)} 
                disabled={idx === steps.length - 1}
                style={{ opacity: idx === steps.length - 1 ? 0.3 : 1, cursor: 'pointer', background: 'none', border: 'none', fontSize: '0.8rem', color: 'var(--text-primary)' }}
              >
                ▼
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button className="btn-primary" onClick={verifySequence}>
          <span>{vn ? "Xác minh quy trình" : "Validate Steps"}</span>
        </button>
      </div>
    </div>
  );
}

// --- GAME 3: THỦY XUÂN INCENSE ROLLING (TIMING-BASED CLICK) ---
function IncenseRollingGame({ vn, awardPoints }) {
  const [progress, setProgress] = useState(0);
  const [bouquetsMade, setBouquetsMade] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Clear active interval on unmount
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleStartRoll = () => {
    if (isRolling) return;
    setIsRolling(true);
    setProgress(0);
    
    let speed = 2.8;
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        let next = prev + speed;
        if (next >= 100) {
          clearInterval(intervalRef.current);
          setIsRolling(false);
          return 100;
        }
        return next;
      });
    }, 30);
  };

  const handlePressDough = () => {
    if (!isRolling) return;
    clearInterval(intervalRef.current);
    setIsRolling(false);

    // Perfect scent zone: 65% to 85% on progress scale
    if (progress >= 65 && progress <= 85) {
      const currentCount = bouquetsMade + 1;
      setBouquetsMade(currentCount);
      if (currentCount >= 3) {
        awardPoints(180);
      } else {
        alert(vn 
          ? `Se hương thành công! Bạn đã làm được ${currentCount}/3 bó hương.` 
          : `Incense rod shaped successfully! ${currentCount}/3 bundles ready.`);
      }
    } else {
      alert(vn 
        ? "Tiếc quá! Bột nhào chưa bám đều cành hương (chưa bấm đúng vùng hoàn hảo)."
        : "Too early or too late! The powder was not glued evenly onto the core.");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <p style={{ textAlign: 'center', fontSize: '0.95rem' }}>
        {vn
          ? "Nhấn 'Bắt đầu se' và bấm 'Se bột' chính xác khi thanh năng lượng chạy vào 'Vùng Hoàn Hảo' màu xanh."
          : "Click 'Start Roll' and hit 'Lock/Roll' precisely when the bar lies inside the green 'Perfect Zone'."}
      </p>

      {/* Progress Bar Display */}
      <div style={{
        width: '100%',
        maxWidth: '350px',
        height: '24px',
        background: 'var(--bg-tertiary)',
        borderRadius: '12px',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid var(--border-color)'
      }}>
        {/* Perfect Hit Zone */}
        <div style={{
          position: 'absolute',
          left: '65%',
          width: '20%',
          height: '100%',
          background: 'rgba(46, 125, 50, 0.4)',
          borderLeft: '1px dashed #2e7d32',
          borderRight: '1px dashed #2e7d32',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.65rem',
          color: '#fff',
          fontWeight: 'bold',
          zIndex: 1
        }}>
          {vn ? "Hoàn Hảo" : "Perfect"}
        </div>
        
        {/* Active slider bar */}
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'var(--hue-purple)',
          transition: 'width 0.05s linear'
        }} />
      </div>

      {/* Score indicator */}
      <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
        {vn ? `Bó hương hoàn thành: ${bouquetsMade}/3` : `Incense Made: ${bouquetsMade}/3`}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button 
          className="btn-secondary" 
          onClick={handleStartRoll}
          disabled={isRolling}
          style={{ opacity: isRolling ? 0.5 : 1 }}
        >
          {vn ? "Bắt đầu se" : "Start Roll"}
        </button>
        
        <button 
          className="btn-accent" 
          onClick={handlePressDough}
          disabled={!isRolling}
          style={{ opacity: !isRolling ? 0.5 : 1 }}
        >
          {vn ? "Se bột nhang" : "Lock / Roll"}
        </button>
      </div>
    </div>
  );
}

// --- GAME 4: PHÚ CAM CONICAL HAT ASSEMBLY (REBUILT WITH SVG) ---
function HatAssemblyGame({ vn, awardPoints }) {
  const ringConfig = [
    { id: 'ring-1', text: { vn: "Vành cốt tre đại (vành 1-5)", en: "Outer main base frame (ring 1-5)" } },
    { id: 'ring-2', text: { vn: "Vành khung thân nón (vành 6-11)", en: "Mid support rings (ring 6-11)" } },
    { id: 'ring-3', text: { vn: "Vành định hình đỉnh nón (vành 12-16)", en: "Inner top core rings (ring 12-16)" } },
    { id: 'leaves', text: { vn: "Phủ 2 lớp lá cọ cơi non sấy trắng", en: "Apply double layers of sun-dried palm leaves" } }
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const handleAssemble = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <p style={{ textAlign: 'center', fontSize: '0.95rem' }}>
        {vn
          ? "Lắp ráp nón lá Huế theo đúng thứ tự xương vành tre từ ngoài vào trong, sau đó phủ lá cọ cơi."
          : "Assemble the conical hat step-by-step by placing structural rings and palm leaves."}
      </p>

      {/* Responsive, Pixel-perfect SVG Conical Hat representation */}
      <div style={{
        width: '280px',
        height: '200px',
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px'
      }}>
        <svg viewBox="0 0 200 150" style={{ width: '100%', height: '100%' }}>
          {/* Static guideline frame */}
          <path d="M 100 10 L 20 130 L 180 130 Z" fill="none" stroke="rgba(111,66,193,0.1)" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="20" y1="130" x2="180" y2="130" stroke="rgba(111,66,193,0.1)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Ring 1 (Outer / Base) */}
          {currentStep >= 1 && (
            <path d="M 23 126 Q 100 142 177 126" fill="none" stroke="var(--hue-purple)" strokeWidth="4.5" strokeLinecap="round" />
          )}
          
          {/* Ring 2 (Middle) */}
          {currentStep >= 2 && (
            <path d="M 50 85 Q 100 97 150 85" fill="none" stroke="var(--hue-purple)" strokeWidth="3.5" strokeLinecap="round" />
          )}
          
          {/* Ring 3 (Top / Inner) */}
          {currentStep >= 3 && (
            <path d="M 75 45 Q 100 52 125 45" fill="none" stroke="var(--hue-purple)" strokeWidth="3" strokeLinecap="round" />
          )}

          {/* Leaves Cover (Step 4) - covers the whole hat with premium imperial ivory color and smooth look */}
          {currentStep >= 4 && (
            <g>
              <defs>
                <linearGradient id="hatLeafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="50%" stopColor="#F5EFE2" />
                  <stop offset="100%" stopColor="#EADEC9" />
                </linearGradient>
              </defs>
              {/* Conical leaf shapes */}
              <path d="M 100 10 L 20 130 Q 100 145 180 130 Z" fill="url(#hatLeafGradient)" stroke="var(--hue-yellow)" strokeWidth="2" />
              {/* Decorative stitches */}
              <path d="M 100 10 L 100 137" stroke="rgba(111,66,193,0.18)" strokeWidth="1.2" strokeDasharray="3 3" />
              <path d="M 100 10 L 60 134" stroke="rgba(111,66,193,0.18)" strokeWidth="1.2" strokeDasharray="3 3" />
              <path d="M 100 10 L 140 134" stroke="rgba(111,66,193,0.18)" strokeWidth="1.2" strokeDasharray="3 3" />
              {/* Circular stitching lines matching the rings */}
              <path d="M 27 124 Q 100 139 173 124" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M 52 83 Q 100 95 148 83" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M 76 43 Q 100 50 124 43" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 2" />
            </g>
          )}
        </svg>
      </div>

      {/* Step details */}
      {currentStep < ringConfig.length ? (
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', display: 'block', color: 'var(--text-secondary)' }}>{vn ? "Bước tiếp theo:" : "Next step:"}</span>
          <strong style={{ fontSize: '0.95rem', color: 'var(--hue-purple)' }}>
            {vn ? ringConfig[currentStep].text.vn : ringConfig[currentStep].text.en}
          </strong>
          <div style={{ marginTop: '15px' }}>
            <button className="btn-accent" onClick={handleAssemble}>
              <span>{vn ? "Lắp ráp phần này" : "Assemble Layer"}</span>
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <strong style={{ display: 'block', color: 'var(--hue-purple)', marginBottom: '15px' }}>
            {vn ? "Nón lá đã được lắp ráp thành công! ✨" : "Conical hat fully assembled! ✨"}
          </strong>
          <button className="btn-primary" onClick={() => awardPoints(250)}>
            <span>{vn ? "Nhận 250 điểm thưởng" : "Claim 250 Points"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function Experiences({ language, user, setPoints, currentPoints }) {
  const [activeGame, setActiveGame] = useState('sinh'); // sinh, flower, incense, hat
  const [gameWon, setGameWon] = useState(false);
  const [scoreEarned, setScoreEarned] = useState(0);

  const vn = language === 'vn' || language === 'sign';

  const awardPoints = (pts) => {
    setPoints(prev => prev + pts);
    setScoreEarned(pts);
    setGameWon(true);
  };

  const resetGame = () => {
    setGameWon(false);
    setScoreEarned(0);
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {vn ? "Trải nghiệm tương tác" : "Interactive Experiences"}
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
        {vn 
          ? "Tự tay tìm hiểu quy trình chế tác thủ công truyền thống qua các trò chơi tương tác thú vị."
          : "Discover traditional manufacturing secrets by playing through these browser mini-games."}
      </p>

      {/* Grid Layout: Left Switch columns, Right active game canvas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }} className="experiences-grid">
        {/* Game Switchers list */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '12px'
        }}>
          {[
            { id: 'sinh', title: { vn: "Tô màu Tranh Sình", en: "Color Sình Painting" } },
            { id: 'flower', title: { vn: "Gấp Hoa Giấy Thanh Tiên", en: "Paper Flowers" } },
            { id: 'incense', title: { vn: "Se Hương Thủy Xuân", en: "Roll Incense" } },
            { id: 'hat', title: { vn: "Khâu Nón Lá Phú Cam", en: "Assemble Conical Hat" } }
          ].map(game => (
            <button
              key={game.id}
              onClick={() => {
                setActiveGame(game.id);
                resetGame();
              }}
              style={{
                background: activeGame === game.id ? 'var(--hue-purple)' : 'var(--bg-secondary)',
                color: activeGame === game.id ? '#ffffff' : 'var(--text-primary)',
                border: activeGame === game.id ? 'none' : '1px solid var(--border-color)',
                padding: '10px 18px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                transition: 'var(--transition-smooth)'
              }}
            >
              {vn ? game.title.vn : game.title.en}
            </button>
          ))}
        </div>

        {/* Selected Game Workspace */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '2px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: '40px 20px',
          boxShadow: '0 10px 30px var(--shadow-color)',
          position: 'relative'
        }}>
          {/* User Score Points Indicator */}
          <div style={{
            position: 'absolute',
            top: '16px',
            right: '20px',
            background: 'var(--hue-yellow)',
            color: '#121016',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Award size={14} />
            <span>Score: {currentPoints} PTS</span>
          </div>

          {gameWon ? (
            /* Game Victory Screen */
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{
                background: 'rgba(77, 182, 172, 0.1)',
                color: 'var(--hue-turquoise)',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                animation: 'pulse 1.5s infinite'
              }}>
                <CheckCircle2 size={48} />
              </div>
              <h2 style={{ color: 'var(--hue-purple)', marginBottom: '10px' }}>
                {vn ? "Tuyệt vời! Bạn đã hoàn thành xuất sắc" : "Congratulations! Task Completed"}
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                {vn 
                  ? `Bạn nhận được thêm +${scoreEarned} điểm thưởng di sản.`
                  : `You earned +${scoreEarned} cultural experience points.`}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <button className="btn-secondary" onClick={resetGame}>
                  <RotateCcw size={16} />
                  <span>{vn ? "Chơi lại" : "Play Again"}</span>
                </button>
                <button className="btn-primary" onClick={() => setActiveGame(activeGame === 'sinh' ? 'flower' : activeGame === 'flower' ? 'incense' : activeGame === 'incense' ? 'hat' : 'sinh')}>
                  <span>{vn ? "Trò chơi tiếp theo" : "Next Game"}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            /* Active Game Screen */
            <div>
              {activeGame === 'sinh' && <SinhColoringGame vn={vn} awardPoints={awardPoints} />}
              {activeGame === 'flower' && <FlowerSortingGame vn={vn} awardPoints={awardPoints} />}
              {activeGame === 'incense' && <IncenseRollingGame vn={vn} awardPoints={awardPoints} />}
              {activeGame === 'hat' && <HatAssemblyGame vn={vn} awardPoints={awardPoints} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
