import {
  BoardTheme,
  BoardThemeId,
  Locale,
  PieceSkin,
  PieceSkinId,
  UiThemeId,
} from "@/types/chess";

export interface UiThemePreset {
  id: UiThemeId;
  name: string;
  nameVi: string;
  description: string;
  descriptionVi: string;
  isLight?: boolean;
  bgPrimary: string;
  bgInset: string;
  bgSurface: string;
  bgElevated: string;
  textPrimary: string;
  textSecondary: string;
  accentGold: string;
  accentGoldLight: string;
  accentGoldDeep: string;
  accentGoldContrast: string;
  accentWood: string;
  accentGreen: string;
  accentDanger: string;
  borderSubtle: string;
  recommendedBoard: BoardThemeId;
  recommendedPiece: PieceSkinId;
}

export const UI_THEMES: Record<UiThemeId, UiThemePreset> = {
  "imperial-gold": {
    id: "imperial-gold",
    name: "Imperial Atelier",
    nameVi: "Hoàng Gia Đế Vương",
    description:
      "Velvet obsidian salon with 24K brushed champagne gold and warm ivory.",
    descriptionVi:
      "Salon nhung đen hoàng gia kết hợp vàng champagne 24K và ngà ấm.",
    bgPrimary: "#0E0F12",
    bgInset: "#14161B",
    bgSurface: "#1A1D24",
    bgElevated: "#232731",
    textPrimary: "#F6EFE0",
    textSecondary: "#ABA395",
    accentGold: "#D6B26B",
    accentGoldLight: "#ECD094",
    accentGoldDeep: "#A68240",
    accentGoldContrast: "#111216",
    accentWood: "#B98D5E",
    accentGreen: "#8FB38A",
    accentDanger: "#CC6E66",
    borderSubtle: "rgba(214, 178, 107, 0.16)",
    recommendedBoard: "walnut-maple",
    recommendedPiece: "tournament-staunton",
  },
  "royal-navy": {
    id: "royal-navy",
    name: "Midnight Sapphire",
    nameVi: "Lam Ngọc Hoàng Gia",
    description: "Deep midnight sapphire paired with gilded royal brass.",
    descriptionVi: "Xanh lam ngọc đêm sâu lắng phối đồng vàng vương giả.",
    bgPrimary: "#0A101B",
    bgInset: "#0F1726",
    bgSurface: "#141F33",
    bgElevated: "#1C2B44",
    textPrimary: "#F4F0E8",
    textSecondary: "#9AA8BE",
    accentGold: "#DCB972",
    accentGoldLight: "#F0D59B",
    accentGoldDeep: "#AC8843",
    accentGoldContrast: "#0A101B",
    accentWood: "#8FA4C4",
    accentGreen: "#7EB89A",
    accentDanger: "#D4726A",
    borderSubtle: "rgba(220, 185, 114, 0.16)",
    recommendedBoard: "nordic-slate",
    recommendedPiece: "marble-carrara",
  },
  "emerald-salon": {
    id: "emerald-salon",
    name: "Emerald Heritage",
    nameVi: "Lục Bảo Hoàng Tộc",
    description: "Deep heritage velvet green and antique brass inlays.",
    descriptionVi: "Xanh lục bảo nhung sâu phối viền đồng cổ điển.",
    bgPrimary: "#0B1410",
    bgInset: "#101D17",
    bgSurface: "#15261E",
    bgElevated: "#1D3329",
    textPrimary: "#F3EDE0",
    textSecondary: "#99B0A4",
    accentGold: "#D5B16C",
    accentGoldLight: "#EBD094",
    accentGoldDeep: "#A5813E",
    accentGoldContrast: "#0B1410",
    accentWood: "#B58B62",
    accentGreen: "#8FC099",
    accentDanger: "#CF736B",
    borderSubtle: "rgba(213, 177, 108, 0.16)",
    recommendedBoard: "olive-cream",
    recommendedPiece: "jade-alabaster",
  },
  "espresso-bronze": {
    id: "espresso-bronze",
    name: "Mahogany & Bronze",
    nameVi: "Gỗ Gụ & Đồng Cổ",
    description: "Rich dark mahogany library with burnished copper-gold.",
    descriptionVi: "Không gian thư viện gỗ gụ nâu trầm phối đồng đánh bóng.",
    bgPrimary: "#140E0C",
    bgInset: "#1B1310",
    bgSurface: "#231915",
    bgElevated: "#2F221C",
    textPrimary: "#F6EDE1",
    textSecondary: "#B6A395",
    accentGold: "#D6A368",
    accentGoldLight: "#ECC390",
    accentGoldDeep: "#A6753F",
    accentGoldContrast: "#140E0C",
    accentWood: "#B58B62",
    accentGreen: "#95B084",
    accentDanger: "#D17168",
    borderSubtle: "rgba(214, 163, 104, 0.16)",
    recommendedBoard: "mahogany-cream",
    recommendedPiece: "rosewood-ivory",
  },
  "charcoal-gold": {
    id: "charcoal-gold",
    name: "Charcoal & Gold",
    nameVi: "Than Chì & Vàng Đồng",
    description: "Warm matte studio charcoal with muted antique gold.",
    descriptionVi: "Nền than chì ấm áp kết hợp vàng đồng cổ điển.",
    bgPrimary: "#151719",
    bgInset: "#1B1E21",
    bgSurface: "#202426",
    bgElevated: "#282C2F",
    textPrimary: "#F2EBDD",
    textSecondary: "#A7A298",
    accentGold: "#C6A56B",
    accentGoldLight: "#DEC28E",
    accentGoldDeep: "#9C7C46",
    accentGoldContrast: "#151719",
    accentWood: "#B58B62",
    accentGreen: "#8EAA83",
    accentDanger: "#C26B63",
    borderSubtle: "rgba(242, 235, 221, 0.10)",
    recommendedBoard: "walnut-maple",
    recommendedPiece: "tournament-staunton",
  },
  "ivory-atelier": {
    id: "ivory-atelier",
    name: "Ivory Atelier (Light)",
    nameVi: "Giấy Ngà Ban Ngày (Sáng)",
    description: "Warm royal parchment daylight mode with deep espresso ink.",
    descriptionVi: "Chế độ nền sáng giấy ngà ấm với chữ mực nâu sẫm.",
    isLight: true,
    bgPrimary: "#EFE9DC",
    bgInset: "#E6DFCF",
    bgSurface: "#FAF7F0",
    bgElevated: "#E2D9C6",
    textPrimary: "#1E1B18",
    textSecondary: "#5F584F",
    accentGold: "#9E7538",
    accentGoldLight: "#B88C4A",
    accentGoldDeep: "#7A5724",
    accentGoldContrast: "#FAF7F0",
    accentWood: "#8F6540",
    accentGreen: "#4B7A53",
    accentDanger: "#B34B44",
    borderSubtle: "rgba(158, 117, 56, 0.22)",
    recommendedBoard: "walnut-maple",
    recommendedPiece: "tournament-staunton",
  },
};

export function getUiThemeLabel(t: UiThemePreset, locale: Locale): string {
  return locale === "vi" ? t.nameVi : t.name;
}

export function getSafeUiTheme(id: string | undefined): UiThemePreset {
  if (id && id in UI_THEMES) return UI_THEMES[id as UiThemeId];
  return UI_THEMES["imperial-gold"];
}

export function getSafeBoardTheme(id: string | undefined): BoardTheme {
  if (id && id in BOARD_THEMES) return BOARD_THEMES[id as BoardThemeId];
  return BOARD_THEMES["walnut-maple"];
}

export function getSafePieceSkin(id: string | undefined): PieceSkin {
  if (id && id in PIECE_SKINS) return PIECE_SKINS[id as PieceSkinId];
  return PIECE_SKINS["tournament-staunton"];
}

export const BOARD_THEMES: Record<BoardThemeId, BoardTheme> = {
  "walnut-maple": {
    id: "walnut-maple",
    name: "Walnut & Maple",
    nameVi: "Óc Chó & Phong Cổ Điển",
    description:
      "Classic European tournament cabinet in warm American walnut and figured maple.",
    descriptionVi:
      "Bàn cờ gỗ óc chó Mỹ phối gỗ phong chuẩn giải đấu châu Âu.",
    lightSquare: "#DFC9A6",
    darkSquare: "#7B5338",
    frameWood: "#472E1E",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
  },
  "ebony-boxwood": {
    id: "ebony-boxwood",
    name: "Ebony & Boxwood",
    nameVi: "Gỗ Mun & Hoàng Dương",
    description:
      "Deep matte ebony contrasting with pale satin boxwood and brass inlays.",
    descriptionVi:
      "Gỗ mun đen lì tương phản với gỗ hoàng dương sáng và viền đồng.",
    lightSquare: "#E8D9BE",
    darkSquare: "#2D2926",
    frameWood: "#1E1B19",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
  },
  "olive-cream": {
    id: "olive-cream",
    name: "Academy Olive & Cream",
    nameVi: "Ô-Liu & Kem Học Viện",
    description: "Muted sagewood board inspired by classic European clubs.",
    descriptionVi:
      "Gỗ xanh xô thơm dịu mắt lấy cảm hứng từ các CLB cờ truyền thống.",
    lightSquare: "#EAE3D2",
    darkSquare: "#5C6E58",
    frameWood: "#2A302B",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
  },
  "mahogany-cream": {
    id: "mahogany-cream",
    name: "Royal Mahogany",
    nameVi: "Gỗ Gụ Hoàng Gia",
    description:
      "Lustrous reddish mahogany paired with warm parchment maple squares.",
    descriptionVi:
      "Gỗ gụ đỏ bóng ấm kết hợp ô gỗ phong màu giấy ngà.",
    lightSquare: "#EAD8BF",
    darkSquare: "#6E3526",
    frameWood: "#3B1B13",
    frameAccent: "#DCB972",
    unlockLevel: 1,
  },
  "nordic-slate": {
    id: "nordic-slate",
    name: "Nordic Ash & Slate",
    nameVi: "Đá Phiến & Tần Bì",
    description:
      "Architectural cool slate squares set inside pale smoked ash framing.",
    descriptionVi:
      "Ô đá phiến xám lạnh nằm trong khung gỗ tần bì xông khói.",
    lightSquare: "#E2DFD7",
    darkSquare: "#434E5E",
    frameWood: "#222933",
    frameAccent: "#DCB972",
    unlockLevel: 1,
  },
  "royal-plate": {
    id: "royal-plate",
    name: "3D Royal Emblem",
    nameVi: "3D Huy Hiệu Hoàng Gia",
    description:
      "Sculpted dark wood and gilded emblem plate chessboard (618 KB optimized).",
    descriptionVi:
      "Bàn cờ điêu khắc nổi gắn huy hiệu vàng đồng sang trọng.",
    lightSquare: "#DFC9A6",
    darkSquare: "#533624",
    frameWood: "#2B1B12",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
    isSculptedModel: true,
    modelUrl: "/models/boards/royal-plate.glb",
    modelRotation: [-Math.PI / 2, 0, 0],
    modelScale: [5.08, 5.35, 5.35],
    modelPosition: [-0.12, -0.065, -0.08],
    useInlaidGridOverlay: true,
  },
  "infernal-frost": {
    id: "infernal-frost",
    name: "3D Fire & Frost",
    nameVi: "3D Băng Hỏa Đối Kháng",
    description:
      "Sculpted elemental chessboard contrasting molten ember and glacial frost (727 KB).",
    descriptionVi:
      "Bàn cờ điêu khắc Băng & Lửa đối lập đầy kịch tính.",
    lightSquare: "#B8D6E8",
    darkSquare: "#783222",
    frameWood: "#231B1C",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
    isSculptedModel: true,
    modelUrl: "/models/boards/infernal-frost.glb",
    modelRotation: [0, 0, 0],
    modelScale: [5.92, 5.35, 5.69],
    modelPosition: [0.01, 0.08, 0.06],
  },
  "ocean-crest": {
    id: "ocean-crest",
    name: "3D Ocean Sanctuary",
    nameVi: "3D Đại Dương & San Hô",
    description:
      "Sculpted oceanic wave-framed chessboard with pearl and teal reliefs (989 KB).",
    descriptionVi:
      "Bàn cờ điêu khắc sóng đại dương xanh ngọc và ngà ngọc trai.",
    lightSquare: "#D8E5E4",
    darkSquare: "#27535E",
    frameWood: "#173038",
    frameAccent: "#D6B26B",
    unlockLevel: 1,
    isSculptedModel: true,
    modelUrl: "/models/boards/ocean-crest.glb",
    modelRotation: [-Math.PI / 2, 0, 0],
    modelScale: [6.45, 6.94, 5.45],
    modelPosition: [0, -0.22, 0.22],
    useInlaidGridOverlay: true,
  },
};

export const PIECE_SKINS: Record<PieceSkinId, PieceSkin> = {
  "tournament-staunton": {
    id: "tournament-staunton",
    name: "Boxwood & Ebony Wood",
    nameVi: "Gỗ Hoàng Dương & Mun",
    description:
      "Hand-turned natural boxwood and matte ebonized wood with fine grain.",
    descriptionVi:
      "Gỗ hoàng dương tự nhiên và gỗ mun tiện vân mịn cổ điển.",
    materialKind: "wood",
    whiteColor: "#EADAC0",
    blackColor: "#26211E",
    whiteRoughness: 0.42,
    blackRoughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.18,
    envMapIntensity: 0.95,
    unlockLevel: 1,
  },
  "rosewood-ivory": {
    id: "rosewood-ivory",
    name: "Rosewood & Warm Ivory",
    nameVi: "Gỗ Cẩm Lai & Ngà Sáp",
    description:
      "Rich reddish Indian rosewood paired with satin-lacquered cream ivory.",
    descriptionVi:
      "Gỗ cẩm lai đỏ trầm đánh bóng cùng ngà kem phủ sáp mịn.",
    materialKind: "wood",
    whiteColor: "#F2EBDD",
    blackColor: "#5C271C",
    whiteRoughness: 0.28,
    blackRoughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.45,
    envMapIntensity: 1.15,
    unlockLevel: 1,
  },
  "marble-carrara": {
    id: "marble-carrara",
    name: "Carrara Marble & Onyx",
    nameVi: "Đá Cẩm Thạch & Hắc Diện",
    description:
      "Veined Italian white marble and polished black onyx stone with gloss coat.",
    descriptionVi:
      "Đá cẩm thạch Ý vân mây và đá onyx đen bóng gương sang trọng.",
    materialKind: "marble",
    whiteColor: "#ECEAE4",
    blackColor: "#1D2024",
    whiteRoughness: 0.14,
    blackRoughness: 0.12,
    metalness: 0.04,
    clearcoat: 0.92,
    envMapIntensity: 1.45,
    unlockLevel: 1,
  },
  "obsidian-gold": {
    id: "obsidian-gold",
    name: "24K Gold & Brushed Steel",
    nameVi: "Vàng 24K & Thép Đen",
    description:
      "Solid brushed champagne-gold metal contrasted with gunmetal obsidian steel.",
    descriptionVi:
      "Kim loại vàng champagne 24K phay xước phối thép đen titan.",
    materialKind: "metal",
    whiteColor: "#DFBE78",
    blackColor: "#252930",
    whiteRoughness: 0.22,
    blackRoughness: 0.24,
    metalness: 0.86,
    clearcoat: 0.35,
    envMapIntensity: 1.65,
    unlockLevel: 1,
  },
  "jade-alabaster": {
    id: "jade-alabaster",
    name: "Imperial Jade & Alabaster",
    nameVi: "Ngọc Bích & Bạch Ngọc",
    description:
      "Deep mineral green imperial jade paired with luminous warm alabaster.",
    descriptionVi:
      "Ngọc bích xanh thẫm vân khoáng kết hợp bạch ngọc ấm sáng.",
    materialKind: "jade",
    whiteColor: "#F3EFE4",
    blackColor: "#1F4436",
    whiteRoughness: 0.18,
    blackRoughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.88,
    envMapIntensity: 1.35,
    unlockLevel: 1,
  },
  "crystal-quartz": {
    id: "crystal-quartz",
    name: "Crystal & Smoked Glass",
    nameVi: "Pha Lê & Thủy Tinh Khói",
    description:
      "Translucent optical quartz crystal and smoked dark glass chessmen.",
    descriptionVi:
      "Pha lê trắng trong suốt khúc xạ ánh sáng và thủy tinh khói sẫm.",
    materialKind: "crystal",
    whiteColor: "#EEF4FA",
    blackColor: "#2A3340",
    whiteRoughness: 0.06,
    blackRoughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    transmission: 0.72,
    envMapIntensity: 1.85,
    unlockLevel: 1,
  },
};
