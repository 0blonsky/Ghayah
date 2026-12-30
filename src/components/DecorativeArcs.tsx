import React from 'react';

interface ArcProps {
  className?: string;
  strokeColor?: string;
  opacity?: number;
}

/**
 * Hairline concentric circle rings matching the Domino Effect prototype slides.
 */
export const ConcentricArcs: React.FC<ArcProps> = ({
  className = '',
  strokeColor = '#7d8a96',
  opacity = 0.28,
}) => (
  <svg
    viewBox="0 0 600 600"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="300" cy="300" r="290" stroke={strokeColor} strokeOpacity={opacity} strokeWidth="2" />
    <circle cx="300" cy="300" r="225" stroke={strokeColor} strokeOpacity={opacity} strokeWidth="2" />
  </svg>
);

export const SingleArcRing: React.FC<ArcProps> = ({
  className = '',
  strokeColor = '#c5d4d1',
  opacity = 0.5,
}) => (
  <svg
    viewBox="0 0 600 600"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="300" cy="300" r="290" stroke={strokeColor} strokeOpacity={opacity} strokeWidth="3" />
  </svg>
);

interface BreathingProfileProps {
  phase: 'idle' | 'inhale' | 'hold' | 'exhale';
  isActive: boolean;
}

/**
 * Minimal serene line-art profile illustration matching the Breathing prototype slide,
 * paired with a gentle animated airflow cue driven by the live breathing phase.
 */
export const BreathingProfileArt: React.FC<BreathingProfileProps> = ({ phase, isActive }) => {
  const scaleClass =
    !isActive || phase === 'idle'
      ? 'scale-100'
      : phase === 'inhale'
      ? 'scale-110'
      : phase === 'hold'
      ? 'scale-110'
      : 'scale-95';

  const waveTransform =
    phase === 'inhale'
      ? 'translate-x-2 opacity-95'
      : phase === 'exhale'
      ? '-translate-x-4 opacity-100'
      : phase === 'hold'
      ? 'translate-x-0 opacity-60'
      : 'translate-x-0 opacity-85';

  const durationMs = phase === 'exhale' ? 'duration-[5500ms]' : 'duration-[3800ms]';

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle breathing aura ring */}
      <div
        aria-hidden="true"
        className={`absolute h-64 w-64 rounded-full border border-white/20 bg-white/5 transition-transform ease-in-out ${durationMs} ${scaleClass}`}
      />
      <svg
        viewBox="0 0 280 280"
        fill="none"
        className="relative z-10 h-60 w-60 sm:h-72 sm:w-72"
        role="img"
        aria-label="Calm breathing profile illustration"
      >
        {/* Head, forehead, nose, lips, chin, neck */}
        <path
          d="M150 250 C148 225, 146 205, 134 190 C126 180, 118 178, 112 178 C100 178, 95 170, 95 162 C95 156, 97 152, 93 148 C88 144, 86 138, 90 132 C94 126, 102 121, 104 111 C106 96, 106 76, 118 62 C131 47, 152 43, 174 46 C201 50, 219 72, 219 102 C219 124, 209 144, 198 160 C189 173, 187 188, 191 212"
          stroke="#0d1114"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Closed peaceful eye */}
        <path
          d="M111 104 C118 109, 127 109, 134 103"
          stroke="#0d1114"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* Soft smile under cheek */}
        <path
          d="M114 176 C126 177, 139 173, 147 166"
          stroke="#0d1114"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        {/* Animated airflow swirls */}
        <g
          className={`transition-all ease-in-out ${
            isActive ? durationMs : 'duration-500'
          } ${waveTransform}`}
        >
          <path
            d="M84 139 L63 157 C57 162, 50 158, 51 151 C52 145, 58 143, 62 147"
            stroke="#0d1114"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M86 150 L62 171"
            stroke="#0d1114"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M78 169 L60 184"
            stroke="#0d1114"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <circle cx="52" cy="190" r="2.6" fill="#0d1114" />
        </g>
      </svg>
    </div>
  );
};
