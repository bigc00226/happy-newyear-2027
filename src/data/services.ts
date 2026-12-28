export type ServiceId = "web" | "system" | "ai" | "mobile";

export type Service = {
  id: ServiceId;
  title: string;
  lead: string;
  items: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "web",
    title: "Web Development",
    lead: "目的に合った技術を選び、公開後も育てられるサイトに。",
    items: ["Next.js", "React", "WordPress", "Shopify", "EC-CUBE", "Wix", "STUDIO"],
  },
  {
    id: "system",
    title: "Web System Development",
    lead: "日々の業務の流れを、そのまま使える仕組みに。",
    items: ["業務管理システム", "予約管理システム", "決済システム", "API連携", "データ管理・自動化"],
  },
  {
    id: "ai",
    title: "AI Development",
    lead: "AIを、試すだけで終わらせず、現場で動くものに。",
    items: [
      "AIチャットボット",
      "LLM・RAGシステム",
      "AI業務自動化",
      "AI画像処理",
      "AIを活用した業務効率化",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    lead: "手のひらの上で、迷わず使える体験に。",
    items: ["モバイルアプリ", "Webアプリ", "外部サービス連携"],
  },
];
