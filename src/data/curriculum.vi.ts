import { CURRICULUM_LEVELS, LESSONS } from "@/data/curriculum";
import { CurriculumLevel, Lesson, Locale } from "@/types/chess";

const LEVEL_VI: Record<
  number,
  {
    title: string;
    description: string;
    lessons: Record<string, { title: string; subtitle: string }>;
  }
> = {
  1: {
    title: "Làm Quen Bàn Cờ",
    description:
      "Nắm vững hệ tọa độ 64 ô, các hàng, cột, đường chéo và cách xếp quân ban đầu.",
    lessons: {
      "board-basics": {
        title: "Học Cách Hoạt Động Của Bàn Cờ",
        subtitle: "64 ô cờ, cột, hàng, đường chéo & cách xếp quân",
      },
    },
  },
  2: {
    title: "Học Sáu Quân Cờ",
    description:
      "Làm chủ từng quân cờ qua thực hành trực tiếp: cách đi, ăn quân và đặc quyền riêng.",
    lessons: {
      "piece-pawn": {
        title: "Quân Tốt (Pawn)",
        subtitle: "Tiến thẳng, bước nhảy 2 ô đầu tiên & ăn chéo",
      },
      "piece-rook": {
        title: "Quân Xe (Rook)",
        subtitle: "Làm chủ cột mở và hàng ngang",
      },
      "piece-knight": {
        title: "Quân Mã (Knight)",
        subtitle: "Nước nhảy chữ L và khả năng nhảy qua quân khác",
      },
      "piece-bishop": {
        title: "Quân Tượng (Bishop)",
        subtitle: "Đường chéo tầm xa và quy luật gắn liền màu ô",
      },
      "piece-queen": {
        title: "Quân Hậu (Queen)",
        subtitle: "Quân mạnh nhất kết hợp sức mạnh Xe và Tượng",
      },
      "piece-king": {
        title: "Quân Vua (King)",
        subtitle: "Di chuyển từng bước và tránh bước vào ô nguy hiểm",
      },
    },
  },
  3: {
    title: "Hiểu Luật Chơi Cờ Vua",
    description:
      "Chiếu, chiếu hết, hòa cờ (Pat), nhập thành, bắt tốt qua đường, phong cấp và các luật hòa.",
    lessons: {
      "rules-special": {
        title: "Chiếu, Chiếu Hết & Nhập Thành",
        subtitle: "Bài tập tương tác về Chiếu, Chiếu hết & Nhập thành",
      },
    },
  },
  4: {
    title: "Chơi Ván Cờ Đầu Tiên",
    description:
      "Hướng dẫn nguyên tắc khai cuộc, phát triển quân và chơi trọn ván với gia sư AI.",
    lessons: {
      "first-game-principles": {
        title: "Nguyên Tắc Vàng Khai Cuộc",
        subtitle: "Kiểm soát trung tâm, phát triển Mã Tượng, nhập thành sớm",
      },
    },
  },
  5: {
    title: "Chiến Thuật Cờ Vua",
    description:
      "Chĩa đôi (Fork), ghim (Pin), xiên (Skewer), chiếu mở và các đòn chiếu hết cơ bản.",
    lessons: {
      "tactics-forks-pins": {
        title: "Đòn Chĩa Đôi, Ghim & Xiên",
        subtitle: "Đòn tấn công đôi giành lợi thế vật chất ngay lập tức",
      },
    },
  },
  6: {
    title: "Khai Cuộc & Chiến Lược",
    description:
      "Khai cuộc Ý, Tây Ban Nha (Ruy Lopez), Gambit Hậu, Phòng thủ Sicilian và an toàn Vua.",
    lessons: {
      "openings-italian": {
        title: "Khai Cuộc Ý & Các Khai Cuộc Cổ Điển",
        subtitle: "1.e4 e5 2.Nf3 Nc6 3.Bc4 — phát triển nhanh & ép ô f7",
      },
    },
  },
};

const LESSON_VI: Record<
  string,
  {
    levelTitle: string;
    title: string;
    subtitle: string;
    summary: string;
    exercises: Record<
      string,
      {
        title: string;
        prompt: string;
        wrongFeedback: string;
        specificWrongHints?: Record<string, string>;
        successFeedback: string;
        hint: string;
        demoCaptions?: string[];
      }
    >;
  }
> = {
  "board-basics": {
    levelTitle: "Cấp độ 1 — Làm Quen Bàn Cờ",
    title: "Học Cách Hoạt Động Của Bàn Cờ",
    subtitle: "Làm chủ 64 ô cờ, cột, hàng, đường chéo và vị trí xếp quân ban đầu.",
    summary:
      "Mỗi ô trên bàn cờ đều có một địa chỉ tọa độ duy nhất gồm chữ cái (cột) và chữ số (hàng). Hãy tập đọc tọa độ một cách tự nhiên.",
    exercises: {
      "bb-1": {
        title: "Ô Trắng Bên Phải (64 Ô Cờ)",
        prompt:
          "Bàn cờ có 8×8 = 64 ô sáng tối xen kẽ. Quy tắc vàng: 'Ô trắng nằm ở góc dưới bên phải!' Hãy nhấp vào ô góc dưới bên phải (h1) từ góc nhìn quân Trắng.",
        wrongFeedback:
          "Đó chưa phải ô h1. Hãy nhìn dọc theo hàng dưới cùng (Hàng 1) sang tận cột ngoài cùng bên phải (Cột h).",
        specificWrongHints: {
          a1: "a1 là góc tối dưới bên trái. Hãy tìm góc sáng dưới bên phải (h1).",
          h8: "h8 là góc trên bên phải! Hãy đi xuống Hàng 1 để chọn h1.",
        },
        successFeedback:
          "Chính xác! Khi đặt bàn cờ chuẩn, ô h1 ở góc dưới bên phải luôn là ô sáng.",
        hint: "Tìm cột 'h' ở mép phải và hàng '1' ở dưới cùng.",
      },
      "bb-2": {
        title: "Cột (Files): Các Cột Dọc a–h",
        prompt:
          "Các hàng dọc gọi là Cột (Files), đánh dấu từ a đến h từ trái sang phải. Cột e đã được tô sáng. Hãy nhấp vào ô e4 trên cột e.",
        wrongFeedback:
          "Hãy giữ nguyên trên cột e đang sáng và đếm lên hàng thứ 4 từ dưới lên.",
        successFeedback:
          "Tuyệt vời! e4 là một trong những ô nổi tiếng nhất cờ vua — nằm ngay trung tâm bàn cờ.",
        hint: "Men theo cột 'e' đang được đánh dấu lên đến hàng 4.",
      },
      "bb-3": {
        title: "Hàng (Ranks): Các Hàng Ngang 1–8",
        prompt:
          "Các dòng ngang gọi là Hàng (Ranks), đánh số 1 đến 8 từ phía Trắng sang phía Đen. Hàng 4 đang sáng. Hãy nhấp vào ô d4.",
        wrongFeedback:
          "Kiểm tra chữ cái ở dưới: d là cột thứ 4 từ trái sang, trên hàng 4 đang tô sáng.",
        successFeedback:
          "Rất tốt! Cặp ô d4 và e4 tạo nên nền tảng trung tâm vững chắc cho Trắng.",
        hint: "Tìm giao điểm của cột 'd' và hàng ngang số 4.",
      },
      "bb-4": {
        title: "Đường Chéo & Trung Tâm Bàn Cờ",
        prompt:
          "Các dãy ô cùng màu nối chéo nhau gọi là Đường chéo. 4 ô chính giữa (d4, e4, d5, e5) tạo thành Trung tâm — vùng đất vàng của cờ vua. Hãy nhấp vào một trong 4 ô trung tâm.",
        wrongFeedback:
          "Hãy chọn một ô trong hình vuông 2×2 chính giữa bàn cờ: d4, e4, d5 hoặc e5.",
        successFeedback:
          "Chuẩn xác! Kiểm soát trung tâm giúp các quân cờ cơ động tối đa theo mọi hướng.",
        hint: "Nhìn vào giao điểm các cột d, e và hàng 4, 5.",
      },
      "bb-5": {
        title: "Xếp Quân: Hậu Đứng Đúng Màu",
        prompt:
          "32 quân cờ đã vào vị trí xuất phát! Trắng ở hàng 1–2, Đen ở hàng 7–8. Mẹo nhớ: 'Hậu đứng trên ô cùng màu với mình.' Hãy nhấp vào ô đứng ban đầu của Hậu Trắng (d1).",
        wrongFeedback:
          "Hãy nhìn 2 quân cao nhất ở giữa Hàng 1: d1 là ô sáng (Hậu Trắng), e1 là ô tối (Vua Trắng).",
        specificWrongHints: {
          e1: "e1 là Vua Trắng! Hậu Trắng đứng ngay bên cạnh ở ô sáng d1.",
          d8: "d8 là Hậu Đen! Hãy tìm Hậu Trắng ở Hàng 1.",
        },
        successFeedback:
          "Hoàn hảo! Hậu Trắng bắt đầu trên ô sáng d1, còn Hậu Đen bắt đầu trên ô tối d8.",
        hint: "Nhìn Hàng 1, cột 'd' — ngay cạnh Vua Trắng ở e1.",
      },
    },
  },
  "piece-pawn": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Tốt (Pawn)",
    subtitle: "Những chiến binh tiên phong: tiến thẳng và ăn chéo.",
    summary:
      "Tốt đi thẳng về phía trước 1 ô (hoặc 2 ô ở nước đầu tiên) và ăn quân đối phương chéo về phía trước 1 ô.",
    exercises: {
      "pawn-1": {
        title: "Bước Tiến Thẳng",
        prompt:
          "Quân Tốt đi thẳng về phía trước từng ô một — không bao giờ đi lùi. Hãy đi Tốt Trắng từ e3 lên e4.",
        wrongFeedback:
          "Chọn quân Tốt ở e3 và tiến thẳng 1 ô lên e4.",
        successFeedback:
          "Tốt lắm! Tốt tiến thẳng từng ô một vào các ô trống phía trước.",
        hint: "Nhấp Tốt ở e3, sau đó nhấp ô e4 được đánh dấu.",
        demoCaptions: ["Tốt tiến thẳng 1 ô về phía trước"],
      },
      "pawn-2": {
        title: "Bước Nhảy 2 Ô Đầu Tiên",
        prompt:
          "Ở nước đi đầu tiên từ hàng xuất phát (Hàng 2 với Trắng), Tốt có quyền tiến THẲNG 2 Ô! Hãy đẩy Tốt e2 thẳng lên e4.",
        wrongFeedback:
          "Từ e2, bạn có thể đi 1 ô (e3) hoặc 2 ô (e4). Trong bài này hãy nhảy 2 ô lên e4!",
        successFeedback:
          "Khai cuộc tuyệt vời! 1.e4 là nước đi mở màn phổ biến nhất lịch sử cờ vua.",
        hint: "Nhấp Tốt ở e2, rồi chọn ô e4.",
        demoCaptions: ["Bước nhảy đôi đầu tiên lên e4"],
      },
      "pawn-3": {
        title: "Ăn Quân Theo Đường Chéo",
        prompt:
          "Tốt đi thẳng nhưng ĂN QUÂN theo đường chéo 1 ô về phía trước! Hãy dùng Tốt ở d4 ăn Tốt Đen tại e5.",
        wrongFeedback:
          "Ăn chéo về phía trước! Chọn Tốt của bạn ở d4 và đáp lên Tốt Đen ở e5.",
        successFeedback:
          "Bắt quân gọn gàng! Khác với mọi quân khác, Tốt ăn quân khác hướng di chuyển.",
        hint: "Nhấp d4, sau đó nhấp vào Tốt Đen ở e5.",
        demoCaptions: ["Tốt ăn chéo 1 ô về phía trước"],
      },
      "pawn-4": {
        title: "Bị Chặn Phía Trước, Mở Đường Bên Cạnh",
        prompt:
          "Khi có quân địch đứng ngay trước mặt (e5), Tốt bị chặn không thể đi thẳng! Thay vào đó, hãy ăn Tốt Đen đang đứng hở ở f5.",
        wrongFeedback:
          "Tốt Đen ở e5 đang chặn đường thẳng. Hãy nhìn chéo sang phải lên ô f5!",
        successFeedback:
          "Xuất sắc! Tốt không thể ăn thẳng phía trước — chỉ ăn chéo 1 ô về phía trước.",
        hint: "Chọn Tốt ở e4 và ăn chéo sang f5.",
      },
    },
  },
  "piece-rook": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Xe (Rook)",
    subtitle: "Sức mạnh pháo đài trượt dọc theo cột và ngang theo hàng.",
    summary:
      "Quân Xe đi bất kỳ số ô trống nào theo chiều ngang (hàng) hoặc chiều dọc (cột).",
    exercises: {
      "rook-1": {
        title: "Xung Phong Dọc Cột",
        prompt:
          "Quân Xe trượt theo đường thẳng — lên, xuống, trái hoặc phải — xa tùy ý nếu đường trống. Hãy đưa Xe từ a1 lên tận a7.",
        wrongFeedback: "Trượt Xe thẳng lên theo cột a tới ô a7.",
        successFeedback:
          "Tuyệt vời! Hàng số 7 luôn là mục tiêu tấn công lý tưởng của quân Xe.",
        hint: "Nhấp Xe ở a1, rồi nhấp ô a7 gần góc trên bên trái.",
        demoCaptions: ["Xe trượt dọc cột a thông thoáng"],
      },
      "rook-2": {
        title: "Quét Ngang Hàng 7",
        prompt: "Giờ hãy trượt ngang theo hàng 7 để ăn Tốt Đen ở g7!",
        wrongFeedback:
          "Di chuyển ngang dọc theo Hàng 7 từ a7 sang ô Tốt Đen tại g7.",
        successFeedback:
          "Trúng đích! Quân Xe kiểm soát trọn vẹn các tuyến thẳng trên bàn cờ.",
        hint: "Nhấp a7, sau đó nhấp Tốt Đen ở g7.",
      },
      "rook-3": {
        title: "Đường Đi Bị Chặn",
        prompt:
          "Xe không thể nhảy qua quân khác. Xe ở d1 bị Tốt nhà ở d3 cản đường nên không lên d6 thẳng được. Hãy trượt sang ô e1 để chiếm cột e thông thoáng.",
        wrongFeedback:
          "Vì Tốt nhà đang chắn d3, hãy đưa Xe sang phải tới e1 nơi cột e hoàn toàn mở!",
        successFeedback:
          "Tư duy vị trí thông minh! Luôn đặt Xe trên các cột mở.",
        hint: "Nhấp d1, sau đó nhấp ô e1 ngay bên phải.",
      },
      "rook-4": {
        title: "Thử Thách Xe Ăn Hai Quân",
        prompt:
          "Ăn CẢ HAI quân Tốt Đen! Ăn một quân trước, rồi trượt thẳng sang quân thứ hai.",
        wrongFeedback:
          "Đi theo hàng ngang hoặc cột dọc để ăn lần lượt hai quân Tốt Đen.",
        successFeedback:
          "Quét sạch gọn ghẽ! Xe kết nối các đòn ăn ngang dọc cực kỳ mượt mà.",
        hint: "Ăn d1 trước, rồi tiến thẳng dọc cột d lên d7!",
      },
    },
  },
  "piece-knight": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Mã (Knight)",
    subtitle: "Kỵ sĩ nhảy hình chữ L — quân duy nhất nhảy qua đầu quân khác.",
    summary:
      "Quân Mã đi theo hình chữ 'L': 2 ô theo một hướng thẳng và 1 ô vuông góc. Đây là quân duy nhất có thể nhảy qua quân khác.",
    exercises: {
      "knight-1": {
        title: "Cú Nhảy Hình Chữ L",
        prompt:
          "Mã đi theo hình chữ L: 2 ô theo một hướng và 1 ô vuông góc. Để ý mỗi lần nhảy Mã đều đổi màu ô! Hãy nhảy Mã từ d4 sang f5.",
        wrongFeedback:
          "Đếm 2 ô sang phải (d4 → f4) và 1 ô lên trên (f4 → f5) để đáp xuống f5.",
        successFeedback:
          "Chữ L hoàn hảo! Hai ô ngang và một ô lên đáp chuẩn xác tại f5.",
        hint: "Nhấp Mã ở d4, rồi nhấp ô f5 (sang phải 2, lên 1).",
        demoCaptions: [
          "Sang phải 2 ô + lên 1 ô = hình chữ L",
          "Xuống 2 ô + sang trái 1 ô = hình chữ L",
        ],
      },
      "knight-2": {
        title: "Nhảy Vượt Tường Thành",
        prompt:
          "Không bức tường nào cản nổi quân Mã! Dù bị Tốt vây quanh, Mã ở g1 vẫn nhảy vọt qua được. Hãy phát triển Mã lên f3.",
        wrongFeedback:
          "Nhảy thẳng qua hàng Tốt Trắng ở hàng 2! Từ g1 đi lên 2 ô và sang trái 1 ô tới f3.",
        successFeedback:
          "Xuất sắc! Mã rất mạnh ở đầu ván đấu vì có thể nhảy thẳng ra sau hàng Tốt.",
        hint: "Nhấp g1, sau đó nhấp ô f3 hướng về trung tâm.",
        demoCaptions: ["Nhảy gọn gàng qua đầu các quân Tốt nhà"],
      },
      "knight-3": {
        title: "Chỉ Ăn Quân Tại Ô Đáp",
        prompt:
          "Mã chỉ ăn quân nằm ngay tại ô nó ĐÁP XUỐNG — không ăn quân nó nhảy qua. Hãy nhảy từ d4 ăn Xe Đen tại e6!",
        wrongFeedback:
          "Bỏ qua Tốt ở d5 và nhảy thẳng qua đầu nó (lên 2, sang phải 1) đáp xuống Xe ở e6!",
        successFeedback:
          "Bắt được Xe! Nhảy qua Tốt d5 giúp bạn thắng ngay quân Xe giá trị cao.",
        hint: "Nhấp d4, sau đó nhấp e6.",
      },
      "knight-4": {
        title: "Thử Thách Tuần Tra Của Mã",
        prompt:
          "Ăn hết cả 3 quân Tốt Đen bằng những bước nhảy chữ L của quân Mã!",
        wrongFeedback:
          "Dùng các bước nhảy chữ L (2+1) để nhảy chuyền từ Tốt này sang Tốt kia.",
        successFeedback:
          "Phối hợp Mã bậc thầy! Bạn đã làm chủ quân cờ lắt léo nhất bàn cờ.",
        hint: "Đi theo chuỗi bước nhảy chữ L: c3 → e4 → c5 → e6!",
      },
    },
  },
  "piece-bishop": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Tượng (Bishop)",
    subtitle: "Xạ thủ đường chéo gắn liền vĩnh viễn với một màu ô.",
    summary:
      "Tượng trượt bất kỳ khoảng cách nào theo đường chéo. Vì chỉ đi chéo, Tượng ô sáng mãi mãi ở trên ô sáng suốt cả ván.",
    exercises: {
      "bishop-1": {
        title: "Lướt Dọc Đường Chéo Dài",
        prompt:
          "Tượng lướt theo đường chéo qua các ô trống xa tùy ý. Hãy trượt Tượng từ c1 lên g5 theo đường chéo dài.",
        wrongFeedback:
          "Men theo đường chéo tối hướng lên bên phải từ c1 (c1 → d2 → e3 → f4 → g5).",
        successFeedback:
          "Mượt mà! Để ý mọi ô trên tuyến c1–g5 đều là ô tối.",
        hint: "Nhấp c1, sau đó nhấp g5.",
        demoCaptions: ["Tượng lướt êm trên chuỗi ô tối"],
      },
      "bishop-2": {
        title: "Quy Luật Gắn Liền Màu Ô",
        prompt:
          "Vì chỉ đi chéo, Tượng KHÔNG BAO GIỜ đổi màu ô được. Hãy dùng Tượng ô sáng ở f1 ăn Tốt Đen tại b5.",
        wrongFeedback:
          "Trượt chéo lên bên trái dọc theo đường chéo sáng từ f1 tới tận b5.",
        successFeedback:
          "Ra đòn chuẩn xác! Sở hữu cặp Tượng khác màu tạo lợi thế phối hợp rất lớn.",
        hint: "Nhấp f1, rồi nhấp Tốt Đen tại b5.",
      },
      "bishop-3": {
        title: "Đường Chéo Bị Chặn vs Thông Thoáng",
        prompt:
          "Tốt nhà ở d3 đang chặn đường chéo hướng phải của Tượng c1. Hãy đưa Tượng sang hướng ngược lại tới a3!",
        wrongFeedback:
          "Vì Tốt nhà chiếm ô d3, hãy nhìn chéo lên bên trái từ c1 về phía a3.",
        successFeedback:
          "Quan sát tuyệt vời! Cao thủ luôn tránh đặt Tốt cùng màu làm kẹt Tượng của mình.",
        hint: "Nhấp c1, sau đó nhấp a3 ở mép trái.",
      },
      "bishop-4": {
        title: "Quét Sạch Đường Chéo",
        prompt: "Ăn CẢ HAI mục tiêu Đen theo đường chéo bằng quân Tượng!",
        wrongFeedback:
          "Cả hai mục tiêu đều nằm trên đường chéo sáng a1–h8! Hãy trượt dọc đường chéo để bắt từng quân.",
        successFeedback:
          "Xuất sắc! Tượng của bạn đã xé dọc toàn bàn cờ chỉ trong 2 nước đi.",
        hint: "Ăn b2 hoặc g7 trước, rồi lướt thẳng về đầu kia!",
      },
    },
  },
  "piece-queen": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Hậu (Queen)",
    subtitle: "Quân mạnh nhất bàn cờ — hợp nhất sức mạnh của Xe và Tượng.",
    summary:
      "Hậu di chuyển bất kỳ số ô trống nào theo hàng ngang, cột dọc hoặc đường chéo. Hãy bảo vệ Hậu cẩn thận vì mất Hậu thường dẫn đến thua cờ.",
    exercises: {
      "queen-1": {
        title: "Uy Quyền Hoàng Hậu",
        prompt:
          "Quân Hậu kết hợp sức mạnh của cả Xe lẫn Tượng! Từ d1, hãy trượt chéo sang h5.",
        wrongFeedback: "Trượt Hậu chéo lên bên phải từ d1 tới h5.",
        successFeedback:
          "Hãy xem Hậu kiểm soát nhiều ô đến mức nào — lên tới 27 ô từ trung tâm!",
        hint: "Nhấp d1, sau đó nhấp h5 ở mép phải.",
        demoCaptions: [
          "Đi chéo như quân Tượng",
          "Đi thẳng dọc cột như quân Xe",
        ],
      },
      "queen-2": {
        title: "Chính Xác Ngang Dọc & Đường Chéo",
        prompt:
          "Hãy ăn Xe Đen tại d8 thẳng dọc theo cột d bằng Hậu đang đứng ở d3.",
        wrongFeedback:
          "Dùng khả năng đi thẳng như Xe dọc theo cột d để bắt d8.",
        successFeedback:
          "Gọn gàng! Quân Hậu chuyển đổi linh hoạt giữa đường thẳng và đường chéo.",
        hint: "Nhấp d3, sau đó nhấp Xe Đen ở d8.",
      },
      "queen-3": {
        title: "Cú Quét 3 Mục Tiêu",
        prompt:
          "Kết hợp đường thẳng và đường chéo của Hậu để ăn sạch 3 Tốt Đen trong 3 nước!",
        wrongFeedback:
          "Quan sát các đường thẳng và đường chéo từ vị trí Hậu tới các Tốt còn lại.",
        successFeedback:
          "Áp đảo tuyệt đối! Lưu ý: đừng đưa Hậu ra quá sớm khi đối phương còn nhiều quân nhỏ.",
        hint: "Ăn d1 theo hàng ngang, lên d4 theo cột dọc, rồi chéo lên h8!",
      },
    },
  },
  "piece-king": {
    levelTitle: "Cấp độ 2 — Học Sáu Quân Cờ",
    title: "Quân Vua (King)",
    subtitle: "Trái tim của đội quân — đi 1 ô mọi hướng, không bao giờ vào ô nguy hiểm.",
    summary:
      "Vua đi 1 ô theo mọi hướng (ngang, dọc, chéo) — nhưng KHÔNG BAO GIỜ được đi vào ô đang bị quân đối phương tấn công.",
    exercises: {
      "king-1": {
        title: "Bước Tiến Hoàng Gia",
        prompt:
          "Quân Vua đi từng ô một theo mọi hướng. Hãy bước Vua lên 1 ô từ e1 tới e2.",
        wrongFeedback: "Bước thẳng lên 1 ô từ e1 tới e2.",
        successFeedback:
          "Tốt! Ở tàn cuộc, quân Vua trở thành một chiến binh tích cực.",
        hint: "Nhấp Vua ở e1, sau đó nhấp e2.",
        demoCaptions: ["Vua bước 1 ô về phía trước"],
      },
      "king-2": {
        title: "Vua Bắt Quân",
        prompt:
          "Vua có thể ăn bất kỳ quân địch nào đứng sát bên mà không có quân bảo vệ. Hãy dùng Vua ở e4 ăn Tốt Đen tại d5.",
        wrongFeedback:
          "Bước chéo 1 ô từ e4 lên Tốt Đen tại d5.",
        successFeedback:
          "Bắt quân an toàn! Vì Tốt đó không được bảo vệ nên Vua ăn thoải mái.",
        hint: "Nhấp e4, sau đó nhấp d5.",
      },
      "king-3": {
        title: "Không Bao Giờ Bước Vào Thế Chiếu!",
        prompt:
          "Nhìn kỹ nhé! Xe Đen ở a5 đang kiểm soát toàn bộ hàng 5 (a5–h5). Chú ý d5, e5 và f5 KHÔNG sáng xanh vì Vua không được bước vào ô bị chiếu. Hãy bước an toàn sang f4.",
        wrongFeedback:
          "Di chuyển Vua sang phải 1 ô tới f4 — thoát khỏi tầm bắn hàng 5 của Xe Đen.",
        successFeedback:
          "Đã nắm vững luật! Vua không bao giờ được tự ý bước vào ô đang bị tấn công.",
        hint: "Nhấp e4, sau đó nhấp f4.",
      },
    },
  },
  "rules-special": {
    levelTitle: "Cấp độ 3 — Hiểu Luật Chơi Cờ Vua",
    title: "Chiếu, Chiếu Hết & Nhập Thành",
    subtitle: "Nhận diện đòn Chiếu, tung đòn Chiếu hết và bảo vệ Vua bằng Nhập thành.",
    summary:
      "Học mục tiêu tối thượng của cờ vua: Chiếu hết! Đồng thời nắm cách Nhập thành để đưa Vua vào nơi an toàn và kích hoạt Xe.",
    exercises: {
      "rules-1": {
        title: "Tung Đòn Chiếu",
        prompt:
          "Đặt Vua đối phương vào tầm tấn công gọi là Chiếu. Hãy đưa Xe từ e1 lên e7 để Chiếu Vua Đen tại e8!",
        wrongFeedback:
          "Trượt Xe dọc theo cột e lên e7 để tấn công trực diện Vua Đen ở e8.",
        successFeedback:
          "Chiếu! Đen bắt buộc phải xử lý mối đe dọa lên Vua ngay lập tức.",
        hint: "Nhấp Xe ở e1 và đi lên e7.",
      },
      "rules-2": {
        title: "Chiếu Hết Hàng Cuối",
        prompt:
          "Khi Vua bị chiếu và KHÔNG còn nước thoát hợp lệ, đó là Chiếu hết — ván đấu kết thúc ngay! Chính các Tốt Đen đang nhốt Vua ở g8. Đưa Xe từ a1 lên a8 để Chiếu hết!",
        wrongFeedback:
          "Trượt Xe lên tận hàng 8 (ô a8) để Vua Đen không còn đường thoát!",
        successFeedback:
          "Chiếu hết! Để ý các Tốt f7, g7, h7 đã tự chặn lối thoát của Vua Đen.",
        hint: "Nhấp Xe ở a1 và đi lên a8.",
      },
      "rules-3": {
        title: "Nhập Thành Bảo Vệ Vua",
        prompt:
          "Nhập thành là nước đi duy nhất cho phép 2 quân di chuyển cùng lúc: Vua đi 2 ô về phía Xe, và Xe nhảy qua đầu Vua. Nhấp ô g1 để Nhập thành cánh Vua!",
        wrongFeedback:
          "Chọn Vua Trắng ở e1 và đi HAI ô sang phải tới g1 để nhập thành.",
        successFeedback:
          "Đã nhập thành! Vua được che chắn sau hàng Tốt trong khi Xe sẵn sàng vào trung tâm.",
        hint: "Nhấp Vua ở e1, sau đó nhấp ô g1.",
      },
    },
  },
};

export function getCurriculumLevels(locale: Locale): CurriculumLevel[] {
  if (locale === "en") return CURRICULUM_LEVELS;
  return CURRICULUM_LEVELS.map((lvl) => {
    const tr = LEVEL_VI[lvl.level];
    if (!tr) return lvl;
    return {
      ...lvl,
      title: tr.title,
      description: tr.description,
      lessons: lvl.lessons.map((l) => {
        const lTr = tr.lessons[l.id];
        return lTr ? { ...l, title: lTr.title, subtitle: lTr.subtitle } : l;
      }),
    };
  });
}

export function getLocalizedLesson(id: string, locale: Locale): Lesson | undefined {
  const base = LESSONS[id];
  if (!base || locale === "en") return base;
  const tr = LESSON_VI[id];
  if (!tr) return base;

  return {
    ...base,
    levelTitle: tr.levelTitle,
    title: tr.title,
    subtitle: tr.subtitle,
    summary: tr.summary,
    exercises: base.exercises.map((ex) => {
      const exTr = tr.exercises[ex.id];
      if (!exTr) return ex;
      return {
        ...ex,
        title: exTr.title,
        prompt: exTr.prompt,
        wrongFeedback: exTr.wrongFeedback,
        specificWrongHints: exTr.specificWrongHints ?? ex.specificWrongHints,
        successFeedback: exTr.successFeedback,
        hint: exTr.hint,
        demoSequence: ex.demoSequence?.map((d, idx) => ({
          ...d,
          caption: exTr.demoCaptions?.[idx] ?? d.caption,
        })),
      };
    }),
  };
}
