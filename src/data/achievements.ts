export type Rank = {
  /** 部門名 */
  division: string;
  /** メダルの外周に刻む英字 */
  inscription: string;
  rank: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  ranks: readonly Rank[];
};

const engineer: Rank = {
  division: "エンジニア部門",
  inscription: "ENGINEER DIVISION",
  rank: 2,
};

/** 事実だけを記載すること。順位を変更した場合は description も合わせて更新してください。 */
export const achievements: readonly Achievement[] = [
  {
    id: "first-month",
    title: "活動開始から、わずか1か月",
    description:
      "CrowdWorksで活動を開始してから、わずか1か月でエンジニア部門ランキング2位を獲得。",
    ranks: [engineer],
  },
  {
    id: "again",
    title: "継続の先で、再び",
    description: "その後も継続的に活動し、再びエンジニア部門2位を獲得。",
    ranks: [engineer],
  },
  {
    id: "december",
    title: "12月のランキング実績",
    description:
      "12月のランキングでは、エンジニア部門で第2位、デザイナー部門で第3位を獲得。",
    ranks: [
      engineer,
      { division: "デザイナー部門", inscription: "DESIGNER DIVISION", rank: 3 },
    ],
  },
];
