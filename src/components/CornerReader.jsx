import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SPEECH = {
  sitting: "One more chapter!",
  lying: "Look at the cow!",
  elephant: "Toot toot!",
  blocks: "Quack quack!",
  "frog-boat": "Ribbit! Bon voyage!",
};

// Interactive, animated miniature storybook characters, animals, and kids' toys.
// Hovering any character triggers a playful lift + storybook speech bubble!
export default function CornerReader({ variant = "sitting", className = "" }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const renderArt = () => {
    if (variant === "lying") {
      return (
        <svg viewBox="0 0 190 112" className="h-full w-full overflow-visible">
          <ellipse cx="96" cy="102" rx="70" ry="6" fill="#5E554A" opacity="0.1" />
          <motion.g
            animate={reduced ? undefined : { rotate: [-8, 10, -8] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "126px 84px" }}
          >
            <path d="M126 84 Q146 80 154 58" fill="none" stroke="#1E3529" strokeWidth="10" strokeLinecap="round" />
            <circle cx="155" cy="56" r="4.5" fill="#FAF8F4" />
            <ellipse cx="158" cy="51" rx="8" ry="5.5" fill="#B6543A" transform="rotate(-24 158 51)" />
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { rotate: [9, -8, 9] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            style={{ transformOrigin: "132px 87px" }}
          >
            <path d="M132 87 Q156 86 166 67" fill="none" stroke="#284435" strokeWidth="10" strokeLinecap="round" />
            <circle cx="167" cy="65" r="4.5" fill="#FAF8F4" />
            <ellipse cx="170" cy="60" rx="8" ry="5.5" fill="#B6543A" transform="rotate(-18 170 60)" />
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { y: [0, -1.5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M74 78 Q102 65 134 80 Q136 94 120 96 L76 95 Z" fill="#E8B224" />
            <path d="M92 73 Q95 84 91 95 M108 74 Q111 85 107 95" stroke="#FAF8F4" strokeWidth="2.5" opacity="0.55" fill="none" />
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { rotate: [-3, 3.5, -3], y: [0, -1.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "68px 72px" }}
          >
            <circle cx="82" cy="41" r="9" fill="#3B271C" />
            <circle cx="56" cy="37" r="8" fill="#3B271C" />
            <circle cx="76" cy="45" r="3" fill="#B6543A" />
            <circle cx="60" cy="42" r="3" fill="#B6543A" />
            <circle cx="68" cy="59" r="18" fill="#C68B64" />
            <path d="M50 56 C52 40, 84 40, 86 55 C79 49, 71 49, 64 53 C58 50, 53 52, 50 56 Z" fill="#3B271C" />
            <circle cx="85" cy="62" r="4" fill="#C68B64" />
            <motion.g
              animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
              transition={{ duration: 4.2, times: [0, 0.46, 0.49, 0.52, 1], repeat: Infinity }}
              style={{ transformOrigin: "59px 61px" }}
            >
              <circle cx="59" cy="61" r="3.2" fill="#2A1D16" />
              <circle cx="58" cy="59.8" r="1.2" fill="#FFFFFF" />
            </motion.g>
            <ellipse cx="64" cy="66" rx="4.5" ry="2.8" fill="#E67E66" opacity="0.55" />
            <path d="M54 67 Q58 71 62 68" fill="none" stroke="#4A2E20" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>
          <circle cx="54" cy="83" r="5" fill="#C68B64" />
          <path d="M12 91 L44 80 L58 93 L24 99 Z" fill="#386E73" />
          <path d="M16 89 L44 78 L56 90 L26 96 Z" fill="#FAF8F4" stroke="#E3DCD0" strokeWidth="1.2" />
          <motion.path
            d="M44 78 Q35 61 21 69 L30 86 L44 78 Z"
            fill="#FAF8F4"
            stroke="#E3DCD0"
            strokeWidth="1.2"
            animate={reduced ? undefined : { rotate: [-6, 10, -6] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "44px 78px" }}
          />
          <motion.circle
            cx="28"
            cy="52"
            r="2.8"
            fill="#E8B224"
            animate={reduced ? undefined : { y: [4, -10, 4], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      );
    }

    if (variant === "elephant") {
      return (
        <svg viewBox="0 0 160 120" className="h-full w-full overflow-visible">
          <ellipse cx="82" cy="110" rx="54" ry="6" fill="#5E554A" opacity="0.1" />
          <motion.g
            animate={reduced ? undefined : { x: [-4, 4, -4] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.g
              animate={reduced ? undefined : { rotate: [-45, 45, -45] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "54px 103px" }}
            >
              <circle cx="54" cy="103" r="9" fill="#B6543A" />
              <line x1="54" y1="95" x2="54" y2="111" stroke="#FAF8F4" strokeWidth="1.4" opacity="0.5" />
              <circle cx="54" cy="103" r="3.5" fill="#FAF8F4" />
            </motion.g>
            <motion.g
              animate={reduced ? undefined : { rotate: [-45, 45, -45] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "110px 103px" }}
            >
              <circle cx="110" cy="103" r="9" fill="#B6543A" />
              <line x1="110" y1="95" x2="110" y2="111" stroke="#FAF8F4" strokeWidth="1.4" opacity="0.5" />
              <circle cx="110" cy="103" r="3.5" fill="#FAF8F4" />
            </motion.g>
            <rect x="40" y="96" width="84" height="7" rx="3.5" fill="#D6CBB8" />
            <motion.g
              animate={reduced ? undefined : { y: [0, -2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="46" y="44" width="66" height="52" rx="26" fill="#528A96" />
              <motion.path
                d="M112 64 Q124 66 122 76"
                fill="none"
                stroke="#528A96"
                strokeWidth="4"
                strokeLinecap="round"
                animate={reduced ? undefined : { rotate: [-12, 14, -12] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "112px 64px" }}
              />
              <path d="M64 44 H98 V70 Q81 78 64 70 Z" fill="#E8B224" />
              <circle cx="81" cy="57" r="4" fill="#FAF8F4" opacity="0.75" />
              <motion.g
                animate={reduced ? undefined : { rotate: [-6, 10, -6] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "60px 48px" }}
              >
                <ellipse cx="64" cy="58" rx="15" ry="19" fill="#6FA4AF" />
                <ellipse cx="63" cy="59" rx="9" ry="12" fill="#E69A88" opacity="0.55" />
              </motion.g>
              <motion.g
                animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
                transition={{ duration: 4.6, times: [0, 0.46, 0.49, 0.52, 1], repeat: Infinity }}
                style={{ transformOrigin: "52px 54px" }}
              >
                <circle cx="52" cy="54" r="3" fill="#2A1D16" />
                <circle cx="51" cy="52.8" r="1.1" fill="#FFFFFF" />
              </motion.g>
              <ellipse cx="56" cy="61" rx="4" ry="2.4" fill="#E67E66" opacity="0.55" />
              <motion.g
                animate={reduced ? undefined : { rotate: [-10, 10, -10] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "44px 60px" }}
              >
                <path d="M46 60 Q28 62 24 44 Q22 36 30 36" fill="none" stroke="#528A96" strokeWidth="10" strokeLinecap="round" />
                <path d="M26 30 Q36 22 36 34 Q28 38 26 30 Z" fill="#1E3529" />
              </motion.g>
            </motion.g>
          </motion.g>
        </svg>
      );
    }

    if (variant === "blocks") {
      return (
        <svg viewBox="0 0 170 110" className="h-full w-full overflow-visible">
          <ellipse cx="85" cy="102" rx="64" ry="5.5" fill="#5E554A" opacity="0.1" />
          <rect x="20" y="62" width="34" height="34" rx="6" fill="#B6543A" />
          <rect x="25" y="67" width="24" height="24" rx="3" fill="#FAF8F4" opacity="0.92" />
          <text x="37" y="85" textAnchor="middle" fill="#B6543A" fontSize="16" fontWeight="700" fontFamily="Fredoka, sans-serif">A</text>
          <rect x="58" y="62" width="34" height="34" rx="6" fill="#1E3529" />
          <rect x="63" y="67" width="24" height="24" rx="3" fill="#FAF8F4" opacity="0.92" />
          <text x="75" y="85" textAnchor="middle" fill="#1E3529" fontSize="16" fontWeight="700" fontFamily="Fredoka, sans-serif">B</text>
          <motion.g
            animate={reduced ? undefined : { rotate: [-6, 6, -6], y: [0, -3, 0] }}
            transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "56px 58px" }}
          >
            <rect x="39" y="27" width="34" height="34" rx="6" fill="#386E73" />
            <rect x="44" y="32" width="24" height="24" rx="3" fill="#FAF8F4" opacity="0.92" />
            <text x="56" y="50" textAnchor="middle" fill="#386E73" fontSize="16" fontWeight="700" fontFamily="Fredoka, sans-serif">C</text>
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { y: [0, -4, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "126px 88px" }}
          >
            <ellipse cx="126" cy="84" rx="20" ry="13" fill="#E8B224" />
            <circle cx="114" cy="67" r="12" fill="#E8B224" />
            <polygon points="103,65 94,69 103,72" fill="#B6543A" />
            <motion.g
              animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
              transition={{ duration: 3.8, times: [0, 0.46, 0.49, 0.52, 1], repeat: Infinity }}
              style={{ transformOrigin: "111px 65px" }}
            >
              <circle cx="111" cy="65" r="2.3" fill="#2A1D16" />
              <circle cx="110.2" cy="64" r="0.9" fill="#FFFFFF" />
            </motion.g>
            <ellipse cx="115" cy="70" rx="3" ry="1.8" fill="#E67E66" opacity="0.55" />
            <motion.path
              d="M120 82 Q132 76 138 84 Q128 90 120 82 Z"
              fill="#C69738"
              animate={reduced ? undefined : { rotate: [-10, 12, -10] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "122px 82px" }}
            />
          </motion.g>
        </svg>
      );
    }

    if (variant === "frog-boat") {
      return (
        <svg viewBox="0 0 180 96" className="h-full w-full overflow-visible">
          <motion.path
            d="M8 82 Q48 75 90 82 T172 82"
            fill="none"
            stroke="#386E73"
            strokeWidth="2"
            opacity="0.35"
            strokeLinecap="round"
            animate={reduced ? undefined : { x: [-3, 3, -3] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <ellipse cx="48" cy="78" rx="30" ry="8" fill="#1E3529" opacity="0.82" />
          <motion.g
            animate={reduced ? undefined : { y: [0, 0, -10, 0, 0], scaleY: [1, 0.92, 1.06, 0.96, 1] }}
            transition={{ duration: 3.2, times: [0, 0.35, 0.5, 0.65, 1], repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "48px 76px" }}
          >
            <ellipse cx="48" cy="66" rx="18" ry="13" fill="#5EA64A" />
            <circle cx="39" cy="52" r="6.5" fill="#5EA64A" />
            <circle cx="57" cy="52" r="6.5" fill="#5EA64A" />
            <circle cx="39" cy="52" r="4.2" fill="#FAF8F4" />
            <circle cx="57" cy="52" r="4.2" fill="#FAF8F4" />
            <motion.g
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.0, times: [0, 0.18, 0.21, 0.24, 1], repeat: Infinity }}
              style={{ transformOrigin: "48px 52px" }}
            >
              <circle cx="40" cy="52" r="2.2" fill="#2A1D16" />
              <circle cx="58" cy="52" r="2.2" fill="#2A1D16" />
            </motion.g>
            <ellipse cx="35" cy="66" rx="3.2" ry="1.8" fill="#E67E66" opacity="0.55" />
            <ellipse cx="61" cy="66" rx="3.2" ry="1.8" fill="#E67E66" opacity="0.55" />
            <path d="M43 66 Q48 70 53 66" fill="none" stroke="#1E3529" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { y: [-3.5, 3, -3.5], x: [-2, 3, -2], rotate: [-3.5, 3.5, -3.5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "130px 64px" }}
          >
            <polygon points="94,68 166,68 152,80 108,80" fill="#FAF8F4" stroke="#D6CBB8" strokeWidth="1.4" />
            <polygon points="130,32 156,68 104,68" fill="#F3EEE4" stroke="#D6CBB8" strokeWidth="1.4" />
            <polygon points="130,32 130,68 104,68" fill="#FAF8F4" />
          </motion.g>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 156 144" className="h-full w-full overflow-visible">
        <ellipse cx="78" cy="134" rx="48" ry="6" fill="#5E554A" opacity="0.1" />
        <ellipse cx="78" cy="122" rx="38" ry="12" fill="#386E73" />
        <motion.g
          animate={reduced ? undefined : { y: [0, -1.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M54 80 Q78 73 102 80 L106 120 L50 120 Z" fill="#1E3529" />
          <path d="M68 78 L78 86 L88 78" fill="none" stroke="#FAF8F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
        </motion.g>
        <motion.g
          animate={reduced ? undefined : { rotate: [-3, 3.5, -3] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "78px 72px" }}
        >
          <circle cx="58" cy="56" r="4.5" fill="#C68B64" />
          <circle cx="98" cy="56" r="4.5" fill="#C68B64" />
          <circle cx="78" cy="54" r="20" fill="#C68B64" />
          <path d="M58 51 A20 20 0 0 1 98 51 C91 42, 83 42, 78 46 C72 42, 63 43, 58 51 Z" fill="#3B271C" />
          <path d="M78 34 Q86 24 91 32" fill="none" stroke="#3B271C" strokeWidth="3.5" strokeLinecap="round" />
          <motion.g
            animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
            transition={{ duration: 4.4, times: [0, 0.46, 0.49, 0.52, 1], repeat: Infinity }}
            style={{ transformOrigin: "78px 56px" }}
          >
            <circle cx="71" cy="56" r="3.1" fill="#2A1D16" />
            <circle cx="70" cy="54.8" r="1.2" fill="#FFFFFF" />
            <circle cx="85" cy="56" r="3.1" fill="#2A1D16" />
            <circle cx="84" cy="54.8" r="1.2" fill="#FFFFFF" />
          </motion.g>
          <ellipse cx="64" cy="61" rx="4.2" ry="2.6" fill="#E67E66" opacity="0.55" />
          <ellipse cx="92" cy="61" rx="4.2" ry="2.6" fill="#E67E66" opacity="0.55" />
          <path d="M74 62 Q78 66 82 62" fill="none" stroke="#4A2E20" strokeWidth="1.5" strokeLinecap="round" />
        </motion.g>
        <path d="M46 98 L78 105 L110 98 L108 122 L78 128 L48 122 Z" fill="#E8B224" />
        <path d="M50 100 L78 106 L106 100 L104 120 L78 125 L52 120 Z" fill="#FAF8F4" />
        <motion.path
          d="M78 106 Q92 94 102 100 L100 118 L78 123 Z"
          fill="#FAF8F4"
          stroke="#E3DCD0"
          strokeWidth="1"
          animate={reduced ? undefined : { skewY: [0, -8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "78px 114px" }}
        />
        <line x1="78" y1="106" x2="78" y2="125" stroke="#D6CBB8" strokeWidth="1.5" />
        <circle cx="49" cy="111" r="4.8" fill="#C68B64" />
        <circle cx="107" cy="111" r="4.8" fill="#C68B64" />
        <motion.path
          d="M122 28 Q133 24 130 37 Q120 39 122 28 Z"
          fill="#1E3529"
          opacity="0.7"
          animate={reduced ? undefined : { y: [-6, 6, -6], x: [-2, 3, -2], rotate: [-10, 12, -10] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "126px 32px" }}
        />
      </svg>
    );
  };

  return (
    <motion.div
      role="img"
      tabIndex={0}
      aria-label={SPEECH[variant] || "Storybook character"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileHover={reduced ? undefined : { scale: 1.09, y: -3 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      className={`relative cursor-pointer select-none focus-visible:rounded-xl ${className}`}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.82 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: -12, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.88 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="pointer-events-none absolute -top-5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-ink/12 bg-pearl px-3 py-1 font-display text-[11px] font-medium text-espresso shadow-[0_6px_16px_-6px_rgba(30,41,59,0.2)]"
          >
            {SPEECH[variant] || "Hello!"}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-ink/12 bg-pearl"
            />
          </motion.span>
        )}
      </AnimatePresence>
      {renderArt()}
    </motion.div>
  );
}
