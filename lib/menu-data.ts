export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  priceL?: number // Large size price
  category: string
  featured?: boolean
  popular?: boolean
  image?: string
  ingredients?: string[]
}

export interface MenuCategory {
  id: string
  name: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: "cafe",
    name: "CAFE",
    items: [
      {
        id: "cafe-den",
        name: "Cafe Đen",
        price: 10,
        category: "cafe",
      },
      {
        id: "cafe-sua-da",
        name: "Cafe Sữa Đá",
        price: 10,
        category: "cafe",
      },
      {
        id: "cafe-muoi",
        name: "Cafe Muối",
        price: 15,
        category: "cafe",
        popular: true,
      },
      {
        id: "bac-xiu",
        name: "Bạc Xỉu",
        price: 15,
        category: "cafe",
      },
      {
        id: "phildi-kem-sua",
        name: "Phildi Kem Sữa",
        price: 17,
        category: "cafe",
      },
      {
        id: "cafe-den-s-gon",
        name: "Cafe Đen S.Gòn",
        price: 12,
        category: "cafe",
      },
      {
        id: "cafe-sua-s-gon",
        name: "Cafe Sữa S.Gòn",
        price: 12,
        category: "cafe",
      },
    ],
  },
  {
    id: "huong-hoa",
    name: "HƯƠNG HOA",
    items: [
      {
        id: "tra-olong-mang-cau",
        name: "Trà Olong Măng Cầu",
        price: 21,
        category: "huong-hoa",
        popular: true,
      },
      {
        id: "tra-xoai-ba-huong",
        name: "Trà Xoài Bá Hương",
        price: 21,
        category: "huong-hoa",
        description: "(Olong - Hoa Lài - Xoài - Chanh Dây)",
        popular: true,
      },
      {
        id: "tra-vai-hoa-phi",
        name: "Trà Vải Hoa Phi",
        price: 21,
        category: "huong-hoa",
        description: "(Olong - Vải - Hoa Hồng - Hoa Lài)",
        popular: true,
      },
    ],
  },
  {
    id: "tra-sua",
    name: "TRÀ SỮA",
    items: [
      {
        id: "tra-sua-chidori-truyen-thong",
        name: "Trà Sữa Chidori Truyền Thống",
        price: 17,
        priceL: 21,
        category: "tra-sua",
      },
      {
        id: "tra-sua-chidori-full-topping",
        name: "Trà Sữa Chidori Full Topping",
        price: 19,
        priceL: 23,
        category: "tra-sua",
        popular: true,
      },
      {
        id: "tra-sua-chiharu",
        name: "Trà Sữa Chiharu",
        price: 17,
        priceL: 21,
        category: "tra-sua",
      },
      {
        id: "tra-sua-chiharu-full-topping",
        name: "Trà Sữa Chiharu Full Topping",
        price: 19,
        priceL: 23,
        category: "tra-sua",
      },
      {
        id: "tra-sua-khoai-mon",
        name: "Trà Sữa Khoai Môn",
        price: 19,
        priceL: 23,
        category: "tra-sua",
      },
      {
        id: "tra-sua-mix-cheese",
        name: "Trà Sữa Mix Cheese",
        price: 19,
        priceL: 23,
        category: "tra-sua",
        description: "(Mặn, Trứng)",
      },
      {
        id: "tra-sua-matcha-special",
        name: "Trà Sữa MatCha Special",
        price: 19,
        priceL: 23,
        category: "tra-sua",
        popular: true,
      },
      {
        id: "tra-sua-so-co-la",
        name: "Trà Sữa Sô-Cô-La",
        price: 21,
        priceL: 25,
        category: "tra-sua",
      },
      {
        id: "matcha-latte-strawberry",
        name: "Matcha Latte / Strawberry",
        price: 21,
        category: "tra-sua",
      },
    ],
  },
  {
    id: "tra-trai-cay",
    name: "TRÀ TRÁI CÂY",
    items: [
      {
        id: "tra-viet-quat-lac-than-hoa",
        name: "Trà Việt Quất Lạc Thần Hoa",
        price: 19,
        category: "tra-trai-cay",
      },
      {
        id: "tra-dao-cam-sa-lac-than-hoa",
        name: "Trà Đào-Cam-Sả Lạc Thần Hoa",
        price: 19,
        category: "tra-trai-cay",
        popular: true,
      },
      {
        id: "tra-nhiet-doi",
        name: "Trà Nhiệt Đới",
        price: 19,
        category: "tra-trai-cay",
      },
      {
        id: "tra-dao-dua-luoi",
        name: "Trà Đào Dứa Lưới",
        price: 19,
        category: "tra-trai-cay",
        popular: true,
      },
      {
        id: "tra-oi-hong",
        name: "Trà Ổi Hồng",
        price: 19,
        category: "tra-trai-cay",
      },
      {
        id: "tra-lai-kem-cheese",
        name: "Trà Lài Kem Cheese",
        price: 19,
        category: "tra-trai-cay",
      },
      {
        id: "tra-man-hoa-hong-den",
        name: "Trà Mận Hoa Hồng Đen",
        price: 19,
        category: "tra-trai-cay",
      },
    ],
  },
  {
    id: "topping",
    name: "TOPPING",
    items: [
      {
        id: "tran-chau-den-trang",
        name: "Trân Châu (Đen, Trắng)",
        price: 5,
        category: "topping",
      },
      {
        id: "full-topping",
        name: "Full Topping",
        price: 6,
        category: "topping",
        popular: true,
      },
      {
        id: "thach-phomai-tuoi-cafe",
        name: "Thạch (Phomai Tươi, Cafe)",
        price: 5,
        category: "topping",
      },
      {
        id: "pudding-trung-so-co-la-khoai-mon",
        name: "Pudding (Trứng, Sô-Cô-La, Khoai Môn)",
        price: 6,
        category: "topping",
      },
      {
        id: "banh-flan",
        name: "Bánh Flan",
        price: 6,
        category: "topping",
      },
      {
        id: "nua-trai-dao",
        name: "Nửa Trái Đào",
        price: 6,
        category: "topping",
      },
      {
        id: "khuc-bach-phomai-dau-viet-quat",
        name: "Khúc Bạch (Phomai, Dâu, Việt Quất)",
        price: 6,
        category: "topping",
      },
      {
        id: "kem-cheese-man-trung-muoi-ngot",
        name: "Kem Cheese (Mặn, Trứng, Muối, Ngọt)",
        price: 6,
        category: "topping",
      },
    ],
  },
  {
    id: "sua-chua-uong",
    name: "SỮA CHUA UỐNG",
    items: [
      {
        id: "yadu-yakult-dua-luoi",
        name: "Yadu (Yakult Dứa lưới)",
        price: 19,
        category: "sua-chua-uong",
      },
      {
        id: "yavi-yakult-viet-quat",
        name: "Yavi (Yakult Việt Quất)",
        price: 19,
        category: "sua-chua-uong",
      },
    ],
  },
  {
    id: "sua-tuoi",
    name: "SỮA TƯƠI",
    items: [
      {
        id: "sua-tuoi-tc-duong-den",
        name: "Sữa Tươi TC Đường Đen",
        price: 20,
        priceL: 23,
        category: "sua-tuoi",
        popular: true,
      },
      {
        id: "sua-tuoi-tcdd-kem-trung",
        name: "Sữa Tươi TCDD Kem Trứng",
        price: 22,
        priceL: 25,
        category: "sua-tuoi",
      },
    ],
  },
  {
    id: "da-xay",
    name: "ĐÁ XAY",
    items: [
      {
        id: "da-xay-choco-oreo",
        name: "Đá Xay Choco-Oreo",
        price: 25,
        category: "da-xay",
      },
      {
        id: "da-xay-matcha",
        name: "Đá Xay Matcha",
        price: 25,
        category: "da-xay",
      },
    ],
  },
]