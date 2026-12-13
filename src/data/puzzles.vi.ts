import { TACTICAL_PUZZLES } from "@/data/puzzles";
import { Locale, Puzzle } from "@/types/chess";

const PUZZLES_VI: Record<
  string,
  {
    title: string;
    description: string;
    hints: [string, string, string];
    explanation: string;
  }
> = {
  "puz-mate1-backrank": {
    title: "Đòn Kết Liễu Hàng Cuối",
    description:
      "Vua Đen bị chính các quân Tốt của mình giam ở hàng 7. Hãy chiếu hết trong 1 nước.",
    hints: [
      "Nhìn lên hàng 8 nơi Vua Đen đang đứng.",
      "Xe của bạn đang kiểm soát cột d thông thoáng.",
      "Đưa Xe từ d1 lên d8 để chiếu hết!",
    ],
    explanation:
      "1.Rd8# là đòn Chiếu hết hàng cuối kinh điển — Vua không còn ô chạy vì f7, g7, h7 bị bịt kín.",
  },
  "puz-mate1-queen": {
    title: "Đòn Chiếu Hết Học Trò",
    description:
      "Hậu và Tượng của bạn cùng nhắm vào ô yếu nhất gần Vua Đen (f7). Kết thúc ván cờ trong 1 nước!",
    hints: [
      "Tốt f7 chỉ có duy nhất Vua Đen bảo vệ.",
      "Vì Tượng ở c4 yểm trợ ô f7, Vua Đen không thể ăn Hậu của bạn tại đó.",
      "Dùng Hậu ăn Tốt f7: Qxf7#.",
    ],
    explanation:
      "1.Qxf7# tung đòn Scholar's Mate! Tượng c4 bảo vệ Hậu nên Vua Đen không thể ăn lại.",
  },
  "puz-fork-knight": {
    title: "Bắt Hậu Không Người Bảo Vệ",
    description:
      "Hậu Đen vừa bước vào đúng ô tầm bắn của Mã Trắng. Hãy bắt ngay quân Hậu!",
    hints: [
      "Kiểm tra mọi ô mà Mã c3 có thể nhảy tới.",
      "Hậu Đen ở d5 hoàn toàn không có quân nào bảo vệ.",
      "Ăn Hậu bằng nước Nxd5!",
    ],
    explanation:
      "1.Nxd5! Luôn quét xem quân giá trị cao của đối phương có đứng vào ô hình chữ L của Mã hay không.",
  },
  "puz-fork-real": {
    title: "Đòn Chĩa Đôi Hoàng Gia",
    description:
      "Tấn công cùng lúc HAI quân lớn! Tìm nước nhảy Mã vừa chiếu Vua vừa đe dọa bắt Xe.",
    hints: [
      "Tìm ô nằm cách cả e8 và a8 đúng hình chữ L.",
      "Ô c7 tấn công đồng thời cả Vua ở e8 lẫn Xe ở a8.",
      "Đi Nc7+ để chĩa đôi Vua và Xe!",
    ],
    explanation:
      "1.Nc7+! Vì Đen bắt buộc phải chạy Vua thoát chiếu, Mã của bạn sẽ ăn gọn Xe ở a8 ở nước sau.",
  },
  "puz-hanging-bishop": {
    title: "Bắt Quân Treo Trung Tâm",
    description:
      "Đen quên bảo vệ một quân Tốt trung tâm. Hãy bắt gọn quân Tốt không có bảo vệ!",
    hints: [
      "Kiểm tra xem Tốt Đen nào chưa có quân bảo vệ.",
      "Tốt e5 đang hở vì Đen chưa nhảy Mã lên c6.",
      "Dùng Mã ăn e5: Nxe5.",
    ],
    explanation:
      "1.Nxe5 thắng miễn phí 1 Tốt trung tâm! Luôn kiểm tra xem nước đi vừa rồi của đối phương có để hở quân nào không.",
  },
  "puz-pin-rook": {
    title: "Đòn Ghim Tuyệt Đối",
    description:
      "Hậu Đen đang đứng ngay trước mặt Vua Đen trên cột e. Hãy ghim Hậu vào Vua!",
    hints: [
      "Đòn Ghim trói chặt một quân vì nếu chạy nó sẽ làm hở Vua phía sau.",
      "Trượt Xe sang cột e để thẳng hàng với Hậu và Vua Đen.",
      "Đi Re2! Hậu Đen bị khóa cứng trên cột e.",
    ],
    explanation:
      "1.Re2! tạo đòn ghim tuyệt đối: Hậu Đen không thể rời cột e và sẽ bị bắt ở lượt sau.",
  },
  "puz-save-king": {
    title: "Cứu Vua Thoát Chiếu",
    description:
      "Vua bạn đang bị Xe Đen ở e2 chiếu. Hãy tìm cách giải chiếu mạnh nhất!",
    hints: [
      "Nhìn Xe Đen ở e2 — có quân nào bảo vệ nó không?",
      "Vì e2 không có quân bảo vệ, Vua của bạn có thể ăn trực tiếp quân đang chiếu.",
      "Đi Kxe2 để vừa thoát chiếu vừa thắng Xe!",
    ],
    explanation:
      "1.Kxe2! Luôn kiểm tra xem có thể ăn an toàn quân đang chiếu trước khi tính chuyện chạy Vua.",
  },
  "puz-mate2-battery": {
    title: "Pháo Đài Song Xe Chiếu Hết",
    description:
      "Hai Xe xếp chồng trên cột mở tạo sức công phá lớn. Hãy thí Xe đầu ở hàng 8 để Chiếu hết trong 2 nước!",
    hints: [
      "Hai Xe đang xếp thành pin dọc cột e.",
      "Đưa Xe dẫn đầu lên e8+ — Đen buộc phải lấy Xe ăn lên.",
      "Chơi 1.Re8+ Rxe8 2.Rxe8#!",
    ],
    explanation:
      "1.Re8+! buộc 1...Rxe8, dọn đường cho 2.Rxe8# chiếu hết hàng cuối!",
  },
};

export function translatePuzzleCategory(
  category: Puzzle["category"],
  locale: Locale
): string {
  if (locale === "en") return category;
  switch (category) {
    case "Mate in 1":
      return "Chiếu hết 1 nước";
    case "Mate in 2":
      return "Chiếu hết 2 nước";
    case "Fork":
      return "Chĩa đôi (Fork)";
    case "Pin":
      return "Ghim quân (Pin)";
    case "Save Your King":
      return "Cứu Vua";
    case "Hanging Piece":
      return "Bắt quân treo";
  }
}

export function translatePuzzleDifficulty(
  difficulty: Puzzle["difficulty"],
  locale: Locale
): string {
  if (locale === "en") return difficulty;
  switch (difficulty) {
    case "Beginner":
      return "Cơ bản";
    case "Intermediate":
      return "Trung bình";
    case "Advanced":
      return "Nâng cao";
  }
}

export function getLocalizedPuzzles(locale: Locale): Puzzle[] {
  if (locale === "en") return TACTICAL_PUZZLES;
  return TACTICAL_PUZZLES.map((p) => {
    const tr = PUZZLES_VI[p.id];
    if (!tr) return p;
    return {
      ...p,
      title: tr.title,
      description: tr.description,
      hints: tr.hints,
      explanation: tr.explanation,
    };
  });
}
