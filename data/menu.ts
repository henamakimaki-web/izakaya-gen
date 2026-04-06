/** メニューカテゴリ（タブ切り替え用） */
export type MenuCategory = "signature" | "food" | "drink";

export type MenuPhotoItem = {
  id: string;
  title: string;
  price: string;
  category: MenuCategory;
  /** `public` 配下のパス（例: `/images/menu-1.jpg`） */
  imageUrl: string;
};

/** 写真付きメニュー（`.map()` でグリッド表示） */
export const MENU_PHOTOS: MenuPhotoItem[] = [
  {
    id: "sig-1",
    title: "黒毛和牛のアリアータ",
    price: "¥1,580",
    category: "signature",
    imageUrl: "/１.JPG",
  },
  {
    id: "sig-2",
    title: "カキとキノコのアヒージョ",
    price: "¥980",
    category: "signature",
    imageUrl: "/３.JPG",
  },
  {
    id: "sig-3",
    title: "本日の刺身五点盛り",
    price: "¥2,400",
    category: "signature",
    imageUrl: "/images/menu-3.jpg",
  },
  {
    id: "food-1",
    title: "生ハムのイタリアンサラダ",
    price: "¥780",
    category: "food",
    imageUrl: "/２.JPG",
  },
  {
    id: "food-2",
    title: "だし巻き卵",
    price: "¥680",
    category: "food",
    imageUrl: "/images/menu-5.jpg",
  },
  {
    id: "food-3",
    title: "明太子ポテトサラダ",
    price: "¥720",
    category: "food",
    imageUrl: "/images/menu-6.jpg",
  },
  {
    id: "food-4",
    title: "鶏の唐揚げ",
    price: "¥820",
    category: "food",
    imageUrl: "/images/menu-7.jpg",
  },
  {
    id: "drink-1",
    title: "日本酒（各種）",
    price: "¥750〜",
    category: "drink",
    imageUrl: "/４.JPG",
  },
  {
    id: "drink-2",
    title: "焼酎（芋・麦・米）",
    price: "¥680〜",
    category: "drink",
    imageUrl: "/images/menu-9.jpg",
  },
  {
    id: "drink-3",
    title: "ハイボール / サワー",
    price: "¥580",
    category: "drink",
    imageUrl: "/images/menu-10.jpg",
  },
];

export const MENU_TABS: {
  id: MenuCategory;
  labelJa: string;
  labelEn: string;
}[] = [
  { id: "signature", labelJa: "名物", labelEn: "Signature" },
  { id: "food", labelJa: "料理", labelEn: "Food" },
  { id: "drink", labelJa: "お酒", labelEn: "Drink" },
];
