/** 画面写真の中の位置(px)。画像の左上が原点 */
type Box = { left: number; top: number; width: number; height: number };

export type ConsultationScreen = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** 枠で囲んで示す、押すボタンの位置 */
  button: Box;
};

export type ConsultationStep = {
  id: string;
  /** 見出し。改行してよい位置で区切る */
  title: readonly string[];
  description: string;
  /** 入力する項目 */
  fields?: readonly { label: string; required: boolean; note: string }[];
  screen: ConsultationScreen;
  /** スマートフォン用に、ボタンの周りを大きく切り出したもの */
  narrowScreen: ConsultationScreen;
};

/**
 * クラウドワークスで相談する手順。
 * 画面が変わったときは、public/contact/ の画像と button の位置を差し替えてください。
 */
export const consultationSteps: readonly ConsultationStep[] = [
  {
    id: "start",
    title: ["「仕事の相談をはじめる」", "を押す"],
    description: "マイプロフィールにある、オレンジ色のボタンが目印です。",
    screen: {
      src: "/contact/profile.webp",
      alt: "クラウドワークスの Love_Apple のプロフィール。右側に「仕事の相談をはじめる」ボタンがある",
      width: 972,
      height: 327,
      button: { left: 721, top: 42, width: 232, height: 49 },
    },
    narrowScreen: {
      src: "/contact/profile-phone.webp",
      alt: "クラウドワークスのプロフィールにある「仕事の相談をはじめる」ボタン",
      width: 272,
      height: 246,
      button: { left: 21, top: 42, width: 232, height: 49 },
    },
  },
  {
    id: "form",
    title: ["内容を書いて", "送信する"],
    description: "書き終えたら「この内容で相談する」を押すと、相談が届きます。",
    fields: [
      { label: "カテゴリ", required: true, note: "ご依頼に近い分野を選びます。" },
      { label: "メッセージ", required: true, note: "相談したい内容や、ご予算の目安など。ひな形に沿って書き込めます。" },
      { label: "添付ファイル", required: false, note: "参考資料があれば添えられます。" },
    ],
    screen: {
      src: "/contact/form.webp",
      alt: "Love_Apple への相談フォーム。カテゴリ、メッセージ、添付ファイルの欄と「この内容で相談する」ボタンが並ぶ",
      width: 998,
      height: 556,
      button: { left: 271, top: 479, width: 693, height: 46 },
    },
    narrowScreen: {
      src: "/contact/form-phone.webp",
      alt: "相談フォームの入力欄と「この内容で相談する」ボタン",
      width: 858,
      height: 488,
      button: { left: 137, top: 413, width: 693, height: 46 },
    },
  },
];

export const consultationNote =
  "相談を送るには、クラウドワークスの発注者アカウントでのログインが必要です。画面は2026年12月時点のものです。";
