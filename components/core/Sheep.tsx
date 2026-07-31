/** 像云朵一样蓬松的小白羊 — Hero 与 Contact 共用 */
export function Sheep({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden>
      {/* 蓬松羊毛（云朵状） */}
      <g fill="#ffffff">
        <circle cx="40" cy="45" r="22" />
        <circle cx="62" cy="38" r="24" />
        <circle cx="84" cy="46" r="20" />
        <circle cx="52" cy="58" r="20" />
        <circle cx="74" cy="58" r="18" />
      </g>
      {/* 羊头 */}
      <ellipse cx="96" cy="52" rx="11" ry="13" fill="#3A3A3A" />
      <ellipse cx="94" cy="46" rx="6" ry="5" fill="#4A4A4A" />
      {/* 腿 */}
      <rect x="50" y="70" width="4" height="14" rx="2" fill="#3A3A3A" />
      <rect x="66" y="70" width="4" height="14" rx="2" fill="#3A3A3A" />
    </svg>
  );
}
