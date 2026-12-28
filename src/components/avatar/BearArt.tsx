import { useId } from "react";

type BearArtProps = {
  /** 値が変わるたびに、抱えているハートが一度だけ脈打つ */
  beat?: number;
  /** 文字と周囲の余白を省いた、小さな表示向けの切り抜き */
  compact?: boolean;
  className?: string;
};

const BROWN = "#49180e";
const INK = "#140a08";

/** CrowdWorksで使用しているアバターを、拡大しても鮮明なようにベクター化したもの。 */
export function BearArt({ beat = 0, compact = false, className }: BearArtProps) {
  const id = useId();
  const cheek = `${id}-cheek`;
  const heart = `${id}-heart`;

  return (
    <svg
      viewBox={compact ? "95 235 885 845" : "0 0 1080 1080"}
      aria-hidden
      className={className}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <radialGradient id={cheek}>
          <stop offset="0" stopColor="#fbb9b8" />
          <stop offset="0.65" stopColor="#fcc8c6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fee3e1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={heart} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f58a98" />
          <stop offset="0.55" stopColor="#f98f9b" />
          <stop offset="1" stopColor="#f9949c" />
        </linearGradient>
      </defs>

      {/* 頭と体 */}
      <path
        d="M251 1100C250 1035 258 985 271 929C178 890 132 806 132 712C132 634 156 560 197 515C164 488 164 432 194 402C230 362 294 366 318 405C398 356 500 344 588 369C606 328 652 312 692 326C742 343 756 398 728 440C790 490 834 566 846 650"
        fill="#fff"
        stroke={BROWN}
        strokeWidth="12"
      />
      <path
        d="M218 480C214 450 238 424 272 429C268 446 246 466 224 480ZM636 380C652 362 690 372 698 418C680 408 660 392 636 386Z"
        fill="#fbc3c3"
      />
      <ellipse cx="306" cy="688" rx="66" ry="54" fill={`url(#${cheek})`} transform="rotate(-8 306 688)" />
      <ellipse cx="685" cy="608" rx="59" ry="46" fill={`url(#${cheek})`} />
      <g fill={BROWN}>
        <circle className="bear__eye" cx="370" cy="619" r="28" />
        <circle className="bear__eye" cx="601" cy="572" r="28" />
        <ellipse cx="490" cy="605" rx="23" ry="14" />
      </g>
      <path d="M490 612Q494 634 503 650M441 670Q446 678 456 682" fill="none" stroke={BROWN} strokeWidth="11" />

      {/* 抱えているハート */}
      <g key={beat} className={beat > 0 ? "bear__heart bear__heart--beat" : "bear__heart"}>
        <path
          d="M687 722C652 664 598 640 545 645C462 654 408 726 408 800C408 900 470 974 544 1020C584 1046 632 1062 687 1086C742 1062 772 1050 812 1026C850 1004 880 980 905 948C944 900 961 846 958 792C953 700 890 644 820 648C760 650 712 678 687 722Z"
          fill={`url(#${heart})`}
          stroke={INK}
          strokeWidth="13"
        />
        <path
          d="M470 768C474 722 502 690 534 687C545 698 552 712 552 726C520 734 494 758 484 784C476 788 468 780 470 768Z"
          fill="#fde9e3"
        />
      </g>

      {/* 手 */}
      <path
        d="M415 926L452 913C492 890 530 906 546 940C570 976 556 1008 534 1022C500 1042 466 1050 428 1050Z"
        fill="#fff"
      />
      <path d="M415 926L452 913M534 1022C500 1042 466 1050 428 1050" fill="none" stroke={BROWN} strokeWidth="12" />
      <path d="M452 912C492 890 526 904 544 938C566 974 556 1006 534 1022" fill="none" stroke={INK} strokeWidth="13" />
      <path
        d="M943 867C905 856 880 876 868 896C848 922 836 948 839 968C845 1000 868 1012 892 1012C940 1008 968 962 967 918C965 888 954 870 943 867Z"
        fill="#fff"
        stroke={BROWN}
        strokeWidth="12"
      />
      <path
        d="M943 867C905 856 880 876 868 896C848 922 836 948 839 968C842 984 850 996 860 1003M868 900L878 906M848 936L856 940"
        fill="none"
        stroke={INK}
        strokeWidth="13"
      />

      {/* 舞うハート */}
      {!compact && (
        <g fill="#f99ca6" stroke="#80595a" strokeWidth="6">
          <path
            className="bear__float"
            d="M915 340C905 305 880 290 860 298C834 308 828 346 838 385C848 420 864 444 882 452C926 440 972 424 988 380C998 345 976 320 950 322C935 323 922 330 915 340Z"
          />
          <path
            className="bear__float bear__float--late"
            d="M998 542C990 515 970 504 952 511C930 521 924 550 932 580C940 606 954 624 968 628C1006 620 1042 604 1052 575C1058 545 1036 525 1015 530C1007 532 1001 536 998 542Z"
          />
        </g>
      )}
    </svg>
  );
}
