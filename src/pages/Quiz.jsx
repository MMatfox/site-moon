import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Award, CheckCircle2, XCircle, ChevronRight, HelpCircle } from 'lucide-react';

export default function Quiz({ language, user, setPoints }) {
  const [selectedVillage, setSelectedVillage] = useState('sinh');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  const vn = language === 'vn' || language === 'sign';

  const quizData = {
    sinh: [
      {
        question: { vn: "Tranh dân gian làng Sình xuất hiện vào khoảng thế kỷ nào?", en: "In which century did Sình woodblock paintings first appear?" },
        options: [
          { vn: "Thế kỷ 13", en: "13th Century" },
          { vn: "Thế kỷ 15", en: "15th Century" },
          { vn: "Thế kỷ 18", en: "18th Century" },
          { vn: "Thế kỷ 19", en: "19th Century" }
        ],
        answer: 1 // Thế kỷ 15
      },
      {
        question: { vn: "Mục đích sử dụng chủ yếu của tranh dân gian Sình là gì?", en: "What is the primary usage of Sình folk paintings?" },
        options: [
          { vn: "Trang trí phòng khách", en: "Living room decorations" },
          { vn: "Tặng quà đám cưới", en: "Wedding souvenirs" },
          { vn: "Cúng tế tâm linh, cầu an giải hạn", en: "Spiritual offerings & warding off evil spirits" },
          { vn: "Bán cho thương gia xuất khẩu", en: "Export trading" }
        ],
        answer: 2
      },
      {
        question: { vn: "Bản khắc dùng để in tranh Sình được khắc từ loại gỗ nào?", en: "Which wood type is carved to make Sình printing blocks?" },
        options: [
          { vn: "Gỗ mít dẻo dai, ít mối mọt", en: "Jackfruit wood (durable & anti-termite)" },
          { vn: "Gỗ thông nhẹ dễ khắc", en: "Pine wood (lightweight)" },
          { vn: "Gỗ tre chẻ nhỏ", en: "Bamboo sheets" },
          { vn: "Gỗ mun đắt đỏ", en: "Ebony wood" }
        ],
        answer: 0
      },
      {
        question: { vn: "Màu sắc quét lên tranh giấy điệp Sình được lấy từ đâu?", en: "Where are the paint pigments for Sình paper derived from?" },
        options: [
          { vn: "Nhập khẩu sơn dầu từ nước ngoài", en: "Imported synthetic oil paint" },
          { vn: "Bột màu công nghiệp hòa tan", en: "Industrial powder coloring" },
          { vn: "Tự nhiên chế từ lá cây, vỏ sò, gạch đá", en: "Natural sources like leaves, brick clay, and shells" },
          { vn: "Màu nước acrylic hiện đại", en: "Modern acrylic watercolors" }
        ],
        answer: 2
      },
      {
        question: { vn: "Nghệ nhân nổi tiếng nào của làng Sình đã khôi phục các mộc bản cổ?", en: "Which famous artisan revived the ancient woodblocks of Sình?" },
        options: [
          { vn: "Nghệ nhân Nguyễn Văn Sính", en: "Artisan Nguyễn Văn Sính" },
          { vn: "Nghệ nhân Kỳ Hữu Phước", en: "Artisan Kỳ Hữu Phước" },
          { vn: "Nghệ nhân Thân Văn Huy", en: "Artisan Thân Văn Huy" },
          { vn: "Nghệ nhân Võ Chức", en: "Artisan Võ Chức" }
        ],
        answer: 1
      }
    ],
    'thanh-tien': [
      {
        question: { vn: "Hoa giấy Thanh Tiên được làm chủ yếu để phục vụ dịp lễ nào?", en: "Thanh Tiên paper flowers are mainly made for which festival?" },
        options: [
          { vn: "Lễ hội Trung thu rước đèn", en: "Mid-Autumn festival" },
          { vn: "Cúng tổ tiên ngày Tết Nguyên Đán", en: "Ancestor worship during Lunar New Year (Tet)" },
          { vn: "Đám cưới hỏi truyền thống", en: "Traditional wedding banquets" },
          { vn: "Lễ Phật Đản thả hoa đăng", en: "Vesak lantern release" }
        ],
        answer: 1
      },
      {
        question: { vn: "Vì sao làng Thanh Tiên phát triển nghề làm hoa giấy?", en: "Why did Thanh Tiên develop paper flower craft instead of real ones?" },
        options: [
          { vn: "Thời tiết miền Trung lạnh giá ngày Tết khiến hoa tươi không nở kịp", en: "Hue's winter is extremely cold and wet, causing real flowers to rot" },
          { vn: "Nhà vua cấm sử dụng hoa tươi", en: "Royal decree prohibited fresh flowers" },
          { vn: "Lá cây ở đây biến thành giấy tự nhiên", en: "Leaves automatically turned into paper" },
          { vn: "Hoa giấy rẻ tiền hơn", en: "Paper flowers were cheaper" }
        ],
        answer: 0
      },
      {
        question: { vn: "Cành của hoa giấy Thanh Tiên được chẻ tỉ mỉ từ nguyên liệu nào?", en: "What are the stems of Thanh Tiên flowers chiseled from?" },
        options: [
          { vn: "Dây kẽm sắt bọc nhựa", en: "Plastic coated iron wire" },
          { vn: "Cuống lá chuối khô", en: "Dried banana leaf stems" },
          { vn: "Tre già chẻ mỏng dẻo dai", en: "Shaved matured bamboo sticks" },
          { vn: "Nhựa tái chế", en: "Recycled plastic" }
        ],
        answer: 2
      },
      {
        question: { vn: "Đặc điểm nổi bật của màu nhuộm hoa giấy Thanh Tiên xưa là gì?", en: "What was a highlight of ancient Thanh Tiên flower dyes?" },
        options: [
          { vn: "Màu sơn xịt dầu bóng loáng", en: "Glossy oil spray paint" },
          { vn: "Màu chiết xuất tự nhiên không phai nhanh", en: "Natural extracts that don't fade quickly" },
          { vn: "Không có màu, chỉ có màu trắng", en: "Only monochrome white color" },
          { vn: "Màu vẽ chì màu của trẻ em", en: "Color pencil sketches" }
        ],
        answer: 1
      },
      {
        question: { vn: "Loại hoa giấy nổi tiếng nào của Thanh Tiên đã được phục dựng thành công?", en: "Which famous paper flower type of Thanh Tiên was revived?" },
        options: [
          { vn: "Hoa lan giấy", en: "Paper orchid" },
          { vn: "Hoa sen giấy tinh xảo", en: "Intricate paper lotus" },
          { vn: "Hoa anh đào giấy", en: "Paper cherry blossom" },
          { vn: "Hoa hồng giấy thơm", en: "Scented paper rose" }
        ],
        answer: 1
      }
    ],
    'thuy-xuan': [
      {
        question: { vn: "Thành phần tạo mùi hương thơm đặc trưng của hương Thủy Xuân là gì?", en: "What creates the sweet aromatic scent in Thủy Xuân incense?" },
        options: [
          { vn: "Hóa chất tạo mùi hương hoa nhài", en: "Synthetic jasmine chemical scent" },
          { vn: "Hỗn hợp trầm hương cốt quế, thảo quả tự nhiên", en: "Blend of pure sandalwood, cinnamon, and cardamoms" },
          { vn: "Nhựa cao su nung chảy", en: "Smelted rubber resin" },
          { vn: "Lá thông khô xay nhuyễn", en: "Ground dried pine needles" }
        ],
        answer: 1
      },
      {
        question: { vn: "Chân hương làng Thủy Xuân có điểm gì đặc biệt thu hút du khách?", en: "What unique aspect of Thủy Xuân incense sticks attracts visitors?" },
        options: [
          { vn: "Màu đen sẫm giống gỗ đen", en: "Solid black color" },
          { vn: "Được làm bằng kim loại", en: "Made of iron rods" },
          { vn: "Chân nhang nhuộm đủ màu sặc sỡ xếp xòe thành từng bó", en: "Brightly colored sticks arranged in blooming flower bouquets" },
          { vn: "Chân nhang tự phát sáng trong bóng tối", en: "Glow in the dark cores" }
        ],
        answer: 2
      },
      {
        question: { vn: "Chất kết dính tự nhiên dùng để gắn bột hương vào cành tre là gì?", en: "What natural glue binds the incense powder onto the bamboo sticks?" },
        options: [
          { vn: "Keo 502 siêu dính", en: "Superglue" },
          { vn: "Nhựa cây Bời lời nghiền nhuyễn", en: "Crushed bark of Bời Lời trees" },
          { vn: "Hồ dán tinh bột gạo nếp", en: "Sticky rice starch paste" },
          { vn: "Nhựa đường nung nóng", en: "Heated asphalt resin" }
        ],
        answer: 1
      },
      {
        question: { vn: "Làng hương Thủy Xuân nằm gần địa danh du lịch nổi tiếng nào ở Huế?", en: "Which famous tourist landmark is Thủy Xuân village near?" },
        options: [
          { vn: "Lăng Khải Định", en: "Khải Định Tomb" },
          { vn: "Đồi Vọng Cảnh và Lăng Tự Đức", en: "Vọng Cảnh Hill and Tự Đức Tomb" },
          { vn: "Cầu Tràng Tiền", en: "Trường Tiền Bridge" },
          { vn: "Biển Thuận An", en: "Thuận An Beach" }
        ],
        answer: 1
      },
      {
        question: { vn: "Lịch sử làng nghề làm hương Thủy Xuân ước tính khoảng bao nhiêu năm?", en: "How long has Thủy Xuân incense village existed?" },
        options: [
          { vn: "Hơn 100 năm", en: "Over 100 years" },
          { vn: "Hơn 300 năm", en: "Over 300 years" },
          { vn: "Hơn 700 năm", en: "Over 700 years" },
          { vn: "Chỉ mới xuất hiện gần đây", en: "Newly founded" }
        ],
        answer: 2
      }
    ],
    'phu-cam': [
      {
        question: { vn: "Nón lá Phú Cam được khâu tỉ mỉ qua bao nhiêu vành tre tròn định hình?", en: "Phú Cam conical hats are hand-stitched over how many circular bamboo rings?" },
        options: [
          { vn: "12 vành nón", en: "12 rings" },
          { vn: "14 vành nón", en: "14 rings" },
          { vn: "16 vành nón", en: "16 rings" },
          { vn: "18 vành nón", en: "18 rings" }
        ],
        answer: 2 // 16
      },
      {
        question: { vn: "Loại lá chính dùng để phơi sấy khô trắng làm nón Phú Cam là gì?", en: "What is the primary leaf material processed to white for Phú Cam hats?" },
        options: [
          { vn: "Lá chuối non", en: "Banana leaves" },
          { vn: "Lá cọ cơi non sấy trắng", en: "Young green palm leaves" },
          { vn: "Lá dừa xanh", en: "Coconut leaves" },
          { vn: "Lá sen hồ Tịnh Tâm", en: "Lotus leaves" }
        ],
        answer: 1
      },
      {
        question: { vn: "Điểm độc đáo thu hút của chiếc 'nón bài thơ' Phú Cam là gì?", en: "What is the unique artistic feature of Phú Cam's 'poem conical hat'?" },
        options: [
          { vn: "Có gắn thiết bị nghe nhạc cổ truyền", en: "It plays traditional music clips" },
          { vn: "Lớp lá có ẩn giấu các bài thơ hoặc hình ảnh, thấy rõ khi soi trước ánh sáng", en: "It hides poems or silhouettes visible under sunlight" },
          { vn: "Nón được viết chữ trực tiếp bằng mực màu đỏ", en: "Poems are written directly on the outer surface in red ink" },
          { vn: "Nón có thể xếp nhỏ lại bỏ túi quần", en: "It can be folded into a pocket" }
        ],
        answer: 1
      },
      {
        question: { vn: "Nghệ nhân khâu nón bài thơ nổi tiếng của làng Phú Cam là ai?", en: "Who is the representative grand master of Phú Cam poem conical hats?" },
        options: [
          { vn: "Nghệ nhân Nguyễn Bá Thành", en: "Artisan Nguyễn Bá Thành" },
          { vn: "Nghệ nhân Võ Chức", en: "Artisan Võ Chức" },
          { vn: "Nghệ nhân Thân Văn Huy", en: "Artisan Thân Văn Huy" },
          { vn: "Nghệ nhân Kỳ Hữu Phước", en: "Artisan Kỳ Hữu Phước" }
        ],
        answer: 0
      },
      {
        question: { vn: "Làng Phú Cam tọa lạc tại địa bàn nào ở thành phố Huế?", en: "Where is the Phú Cam craft village located inside Hue City?" },
        options: [
          { vn: "Xã Hương Thủy bên lăng Minh Mạng", en: "Huong Thuy near Minh Mang tomb" },
          { vn: "Phường Phước Vĩnh ở trung tâm thành phố", en: "Phước Vĩnh Ward, in the city center" },
          { vn: "Gần cửa Thuận An bên bờ biển", en: "Near Thuan An beach estuary" },
          { vn: "Thành cổ Thuận Hóa", en: "Imperial Citadel grounds" }
        ],
        answer: 1
      }
    ],
    'phuong-duc': [
      {
        question: { vn: "Làng nghề đúc đồng Phường Đúc được hình thành từ khoảng thời gian nào?", en: "When was Phường Đúc bronze casting village established?" },
        options: [
          { vn: "Thế kỷ 15 thời Lê Sơ", en: "15th Century (Le Dynasty)" },
          { vn: "Thế kỷ 17 thời chúa Nguyễn", en: "17th Century (Nguyen Lords Era)" },
          { vn: "Thế kỷ 19 thời vua Nguyễn", en: "19th Century (Nguyen Dynasty)" },
          { vn: "Thời Pháp thuộc đầu thế kỷ 20", en: "Early 20th Century" }
        ],
        answer: 1
      },
      {
        question: { vn: "Tác phẩm đồng hoàng gia nổi tiếng nào đặt trước Thế Miếu Đại Nội được đúc từ đây?", en: "Which famous imperial bronze monuments in front of Thế Miếu were cast here?" },
        options: [
          { vn: "Chín đỉnh đồng khổng lồ (Cửu Đỉnh)", en: "The Nine Dynastic Urns (Cửu Đỉnh)" },
          { vn: "Hai tượng Kỳ Lân", en: "Two Bronze Lions" },
          { vn: "Chín khẩu súng thần công", en: "The Nine Holy Cannons" },
          { vn: "Đại Hồng Chung Cung đình", en: "Imperial Court Gongs" }
        ],
        answer: 0
      },
      {
        question: { vn: "Quả chuông lớn cổ kính tại chùa Thiên Mụ được đúc tại Phường Đúc có tên là gì?", en: "What is the name of the historic giant bell of Thiên Mụ Pagoda cast here?" },
        options: [
          { vn: "Chuông Thiên Mụ", en: "Thien Mu Bell" },
          { vn: "Đại Hồng Chung", en: "Đại Hồng Chung" },
          { vn: "Chuông Thế Miếu", en: "The Mieu Bell" },
          { vn: "Chuông Gia Hội", en: "Gia Hoi Bell" }
        ],
        answer: 1
      },
      {
        question: { vn: "Nguyên liệu pha trộn truyền thống để đúc các đồ đồng chịu nhiệt cao là gì?", en: "What is the primary recipe used to smelt durable bronze in Phường Đúc?" },
        options: [
          { vn: "Sắt pha thép nguội", en: "Cold iron and steel mix" },
          { vn: "Đồng đỏ pha đồng thau", en: "Red copper and brass alloy" },
          { vn: "Nhôm pha thiếc nhẹ", en: "Aluminum and tin mix" },
          { vn: "Chì pha vàng cát", en: "Lead and gold dust" }
        ],
        answer: 1
      },
      {
        question: { vn: "Nghệ nhân đúc đồng huyền thoại đã đúc các quả chuông nặng hàng chục tấn là ai?", en: "Who is the legendary founder of Phường Đúc who successfully cast grand bells?" },
        options: [
          { vn: "Nghệ nhân Nguyễn Văn Sính", en: "Artisan Nguyễn Văn Sính" },
          { vn: "Nghệ nhân Võ Chức", en: "Artisan Võ Chức" },
          { vn: "Nghệ nhân Nguyễn Bá Thành", en: "Artisan Nguyễn Bá Thành" },
          { vn: "Nghệ nhân Thân Văn Huy", en: "Artisan Thân Văn Huy" }
        ],
        answer: 0
      }
    ],
    'bao-la': [
      {
        question: { vn: "Làng đan lát tre Bao La hình thành sớm nhất vào triều đại nào?", en: "Under which historic era did Bao La bamboo weaving first develop?" },
        options: [
          { vn: "Thời Lê Trung Hưng", en: "Le Dynasty" },
          { vn: "Thời Lý Thánh Tông", en: "Ly Dynasty" },
          { vn: "Triều Nguyễn Gia Long", en: "Nguyen Dynasty" },
          { vn: "Thời Tây Sơn Nguyễn Huệ", en: "Tay Son Dynasty" }
        ],
        answer: 0
      },
      {
        question: { vn: "Quy trình xử lý sợi lạt tre tự nhiên chống mối mọt mục nát là gì?", en: "What natural treatment is used on Bao La bamboo strips to prevent termites?" },
        options: [
          { vn: "Sơn dầu phủ bóng PU", en: "PU varnish spray coating" },
          { vn: "Luộc kỹ trong nước vôi loãng", en: "Boiling in lime water" },
          { vn: "Ngâm trong cồn sát khuẩn", en: "Soaking in medical alcohol" },
          { vn: "Phơi khô dưới sương đêm", en: "Drying under night dew" }
        ],
        answer: 1
      },
      {
        question: { vn: "Loại tre nào đạt chuẩn dẻo dai thường được thợ Bao La chọn lựa?", en: "What kind of bamboo is selected by Bao La weavers for its flexible durability?" },
        options: [
          { vn: "Tre non mới mọc ẩm ướt", en: "Wet fresh bamboo shoots" },
          { vn: "Tre già đủ tuổi dẻo dai", en: "Matured flexible bamboo rods" },
          { vn: "Thân tre khô gãy", en: "Dry dead bamboo sticks" },
          { vn: "Tre cảnh lá nhỏ", en: "Ornamental small bamboo" }
        ],
        answer: 1
      },
      {
        question: { vn: "Sản phẩm đan lát tre nghệ thuật xuất khẩu nổi danh của Bao La là gì?", en: "Which creative woven craft is Bao La cooperative highly famous for exporting?" },
        options: [
          { vn: "Thuyền tre và bè tre", en: "Bamboo rafts and boats" },
          { vn: "Chụp đèn/Đèn lồng tre nghệ thuật", en: "Artistic bamboo decoration lamps/lanterns" },
          { vn: "Bàn ghế tre văn phòng", en: "Bamboo office desks and chairs" },
          { vn: "Đũa tre xuất khẩu", en: "Woven chopsticks" }
        ],
        answer: 1
      },
      {
        question: { vn: "Nghệ nhân đi đầu sáng lập các mẫu đèn tre nghệ thuật tại Bao La là ai?", en: "Who is the representative master artisan leading bamboo lantern designs in Bao La?" },
        options: [
          { vn: "Nghệ nhân Võ Chức", en: "Artisan Võ Chức" },
          { vn: "Nghệ nhân Kỳ Hữu Phước", en: "Artisan Kỳ Hữu Phước" },
          { vn: "Nghệ nhân Nguyễn Văn Sính", en: "Artisan Nguyễn Văn Sính" },
          { vn: "Nghệ nhân Thân Văn Huy", en: "Artisan Thân Văn Huy" }
        ],
        answer: 0
      }
    ]
  };

  const currentQuestions = quizData[selectedVillage] || quizData.sinh;

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIdx(0);
    setSelectedAnswerIdx(null);
    setScore(0);
    setQuizFinished(false);
  };

  const selectAnswer = (idx) => {
    if (selectedAnswerIdx !== null) return; // cannot change answer once chosen
    setSelectedAnswerIdx(idx);
    if (idx === currentQuestions[currentQuestionIdx].answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedAnswerIdx(null);
    if (currentQuestionIdx + 1 < currentQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setQuizFinished(true);
    setSaving(true);
    
    // Grant points based on correctness: 50 points per correct answer
    const earnedPoints = score * 50;
    setPoints(prev => prev + earnedPoints);

    // Save results to Supabase (using mock if offline/guest)
    try {
      const dataToInsert = {
        user_id: user?.id || null,
        username: user?.user_metadata?.username || 'Guest_Explorer',
        village_id: selectedVillage,
        score: score,
        completed_at: new Date().toISOString()
      };

      if (user?.id && !user.id.startsWith('guest-') && !isSupabaseOffline) {
        await supabase.from('quiz_scores').insert(dataToInsert);
      } else {
        // Save guest scores locally
        const currentLocal = localStorage.getItem('hue_craft_guest_quiz_scores');
        const scoresList = currentLocal ? JSON.parse(currentLocal) : [];
        scoresList.push({ id: Math.random().toString(36).substr(2, 9), ...dataToInsert });
        localStorage.setItem('hue_craft_guest_quiz_scores', JSON.stringify(scoresList));
      }
      console.log("Quiz scores saved successfully!");
    } catch (e) {
      console.error("Error saving score to database: ", e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px 80px', maxWidth: '600px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--hue-purple)', marginBottom: '10px' }}>
        {vn ? "Đố vui Di sản Huế" : "Cultural Quiz Challenges"}
      </h1>
      <p style={{ textAlign: 'center', margin: '0 auto 30px', color: 'var(--text-secondary)' }}>
        {vn
          ? "Kiểm tra kiến thức về các làng nghề truyền thống sau khi tham quan để nhận phần thưởng."
          : "Validate your knowledge about the villages after visiting and earn exclusive discount vouchers."}
      </p>

      {/* Main Card */}
      <div style={{
        background: 'var(--bg-secondary)',
        border: '2px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        padding: '30px',
        boxShadow: '0 10px 30px var(--shadow-color)'
      }}>
        {!quizStarted ? (
          /* Selection Screen */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--hue-purple)', textAlign: 'center' }}>
              {vn ? "Chọn làng nghề để làm thử thách" : "Select Workshop to Test"}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'sinh', label: { vn: "Làng tranh dân gian Sình", en: "Sình Woodblock Prints" } },
                { id: 'thanh-tien', label: { vn: "Làng hoa giấy Thanh Tiên", en: "Thanh Tiên Paper Flowers" } },
                { id: 'thuy-xuan', label: { vn: "Làng hương Thủy Xuân", en: "Thủy Xuân Incense" } },
                { id: 'phu-cam', label: { vn: "Làng nón lá Phú Cam", en: "Phú Cam Conical Hats" } },
                { id: 'phuong-duc', label: { vn: "Làng đúc đồng Phường Đúc", en: "Phường Đúc Bronze Casting" } },
                { id: 'bao-la', label: { vn: "Làng đan lát tre Bao La", en: "Bao La Bamboo Weaving" } }
              ].map(village => (
                <button
                  key={village.id}
                  onClick={() => setSelectedVillage(village.id)}
                  style={{
                    background: selectedVillage === village.id ? 'var(--hue-purple)' : 'var(--bg-tertiary)',
                    color: selectedVillage === village.id ? '#ffffff' : 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    textAlign: 'left',
                    fontSize: '0.9rem',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  {vn ? village.label.vn : village.label.en}
                </button>
              ))}
            </div>

            <button className="btn-accent" onClick={startQuiz} style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
              <span>{vn ? "Bắt đầu làm bài" : "Start Challenge"}</span>
            </button>
          </div>
        ) : quizFinished ? (
          /* Result Summary Screen */
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              background: score >= 4 ? 'rgba(77,182,172,0.1)' : 'rgba(220,53,69,0.1)',
              color: score >= 4 ? 'var(--hue-turquoise)' : '#dc3545',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px'
            }}>
              <Award size={48} />
            </div>

            <h2 style={{ color: 'var(--hue-purple)', marginBottom: '10px' }}>
              {vn ? `Kết quả: ${score}/5 điểm` : `Completed: ${score}/5 Correct`}
            </h2>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem' }}>
              {score >= 4 
                ? (vn 
                    ? "Xuất sắc! Bạn đã đủ điều kiện để nhận voucher giảm giá du lịch ở trang Phần thưởng." 
                    : "Outstanding! You are now eligible to claim discount rewards on the Rewards page.")
                : (vn
                    ? "Bạn cần đạt tối thiểu 4/5 điểm để nhận mã quà tặng. Hãy tham quan và thử lại nhé!"
                    : "You need at least 4 correct answers to claim vouchers. Review the village pages and try again!")}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button className="btn-secondary" onClick={() => setQuizStarted(false)}>
                <span>{vn ? "Đổi làng nghề" : "Change Quiz"}</span>
              </button>
              <button className="btn-primary" onClick={startQuiz}>
                <span>{vn ? "Làm lại bài" : "Retry"}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Active Question Screen */
          <div>
            {/* Header progress bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                {vn ? "Câu" : "Question"} {currentQuestionIdx + 1} {vn ? "trên" : "of"} {currentQuestions.length}
              </span>
              <span style={{
                background: 'var(--bg-tertiary)',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>
                {vn ? "Đúng" : "Correct"}: {score}
              </span>
            </div>

            {/* Progress line */}
            <div style={{ height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', marginBottom: '25px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                background: 'var(--hue-purple)',
                width: `${((currentQuestionIdx + 1) / currentQuestions.length) * 100}%`,
                transition: 'width 0.3s ease'
              }} />
            </div>

            {/* Question title */}
            <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)', lineHeight: '1.4' }}>
              {vn ? currentQuestions[currentQuestionIdx].question.vn : currentQuestions[currentQuestionIdx].question.en}
            </h3>

            {/* Options list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '25px' }}>
              {currentQuestions[currentQuestionIdx].options.map((opt, idx) => {
                let btnStyle = {
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)'
                };

                if (selectedAnswerIdx !== null) {
                  if (idx === currentQuestions[currentQuestionIdx].answer) {
                    // Correct answer style
                    btnStyle = {
                      background: 'rgba(46,125,50,0.15)',
                      border: '2px solid #2e7d32',
                      color: '#2e7d32'
                    };
                  } else if (idx === selectedAnswerIdx) {
                    // Wrong choice selected
                    btnStyle = {
                      background: 'rgba(220,53,69,0.15)',
                      border: '2px solid #dc3545',
                      color: '#dc3545'
                    };
                  } else {
                    btnStyle = {
                      background: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      opacity: 0.5
                    };
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAnswerIdx !== null}
                    onClick={() => selectAnswer(idx)}
                    style={{
                      ...btnStyle,
                      padding: '12px 16px',
                      borderRadius: '10px',
                      cursor: selectedAnswerIdx === null ? 'pointer' : 'default',
                      textAlign: 'left',
                      fontWeight: 500,
                      fontSize: '0.9rem',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {vn ? opt.vn : opt.en}
                  </button>
                );
              })}
            </div>

            {/* Next question trigger */}
            {selectedAnswerIdx !== null && (
              <button 
                className="btn-accent" 
                onClick={handleNext}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>{currentQuestionIdx + 1 === currentQuestions.length ? (vn ? "Xem kết quả" : "Finish") : (vn ? "Câu tiếp theo" : "Next Question")}</span>
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
