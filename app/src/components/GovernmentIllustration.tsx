
interface Props {
  className?: string;
}

export function GovernmentIllustration({ className }: Props) {
  return (
    <svg
      viewBox="0 0 520 310"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="govWall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D9ECFF" />
          <stop offset="55%" stopColor="#B5D6F5" />
          <stop offset="100%" stopColor="#7EAFE0" />
        </linearGradient>

        <linearGradient id="govSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#79A9D7" />
          <stop offset="100%" stopColor="#A9CDED" />
        </linearGradient>

        <linearGradient id="govRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4F2FF" />
          <stop offset="100%" stopColor="#91BCE5" />
        </linearGradient>

        <linearGradient id="govGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6FA8DD" />
          <stop offset="100%" stopColor="#C1DDF7" />
        </linearGradient>

        <linearGradient id="govGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C7E0F9" stopOpacity=".3" />
          <stop offset="100%" stopColor="#8BB9E5" stopOpacity=".7" />
        </linearGradient>

        <filter id="govBuildingShadow" x="-25%" y="-20%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="7"
            stdDeviation="7"
            floodColor="#477EAF"
            floodOpacity=".2"
          />
        </filter>

        <clipPath id="govMainClip">
          <path d="M250 111 L450 111 L450 270 L250 270Z" />
        </clipPath>
      </defs>

      {/* Background city */}
      <g opacity=".48" fill="#A9CDEC">
        <path d="M0 238 V206 H30 V190 H46 V238Z" />
        <path d="M35 238 V196 H66 V238Z" />
        <path d="M76 238 V214 H100 V188 H116 V238Z" />
        <path d="M124 238 V205 H153 V238Z" />
        <path d="M166 238 V216 H192 V197 H207 V238Z" />
        <path d="M210 238 V220 H235 V238Z" />
      </g>

      {/* Distant building rooftops */}
      <g fill="#BDD9F3" opacity=".7">
        <path d="M0 218 L22 197 L44 218Z" />
        <path d="M105 214 L130 190 L155 214Z" />
        <path d="M170 216 L193 195 L216 216Z" />
      </g>

      {/* Distant trees */}
      <g fill="#A2C8EA" opacity=".75">
        <circle cx="25" cy="232" r="17" />
        <circle cx="44" cy="225" r="22" />
        <circle cx="64" cy="233" r="16" />
        <circle cx="181" cy="233" r="17" />
        <circle cx="201" cy="224" r="23" />
        <circle cx="223" cy="235" r="17" />
      </g>

      {/* Main building shadow */}
      <ellipse
        cx="367"
        cy="279"
        rx="147"
        ry="14"
        fill="#6E9FCF"
        opacity=".2"
      />

      {/* Main government building */}
      <g filter="url(#govBuildingShadow)">

        {/* Building side wall */}
        <path
          d="M431 113 L484 130 L484 265 L431 270Z"
          fill="url(#govSide)"
        />

        {/* Main facade */}
        <path
          d="M235 116 L431 116 L431 270 L235 270Z"
          fill="url(#govWall)"
          stroke="#82B1DC"
          strokeWidth="1.5"
        />

        {/* Main roof structure */}
        <path
          d="M220 116 L330 76 L446 116Z"
          fill="url(#govRoof)"
          stroke="#8DB9E1"
          strokeWidth="1.5"
        />

        <path
          d="M220 116 L330 76 L446 116"
          fill="none"
          stroke="#E8F5FF"
          strokeWidth="4"
        />

        {/* Roof cornice */}
        <path
          d="M224 116 H448 V126 H224Z"
          fill="#8EB9E1"
        />

        <path
          d="M229 127 H443 V133 H229Z"
          fill="#D6EAFD"
        />

        {/* Main building upper details */}
        <g fill="#DCEEFF" opacity=".85">
          <rect x="251" y="139" width="164" height="5" rx="2" />
          <rect x="251" y="174" width="164" height="4" rx="2" />
        </g>

        {/* Tall facade windows */}
        <g fill="url(#govGlass)" stroke="#D9EDFF" strokeWidth="2">
          <rect x="253" y="148" width="16" height="31" rx="3" />
          <rect x="284" y="148" width="16" height="31" rx="3" />
          <rect x="315" y="148" width="16" height="31" rx="3" />
          <rect x="346" y="148" width="16" height="31" rx="3" />
          <rect x="377" y="148" width="16" height="31" rx="3" />
          <rect x="408" y="148" width="13" height="31" rx="3" />
        </g>

        {/* Window highlights */}
        <g stroke="#F1F8FF" strokeWidth="2" opacity=".8">
          <path d="M258 152 V175" />
          <path d="M289 152 V175" />
          <path d="M320 152 V175" />
          <path d="M351 152 V175" />
          <path d="M382 152 V175" />
        </g>

        {/* Main arched entrance section */}
        <path
          d="M248 270 V215
             C248 193 265 181 283 181
             C301 181 318 193 318 215
             V270Z"
          fill="#A0C6EA"
          opacity=".7"
        />

        {/* Entrance inner arch */}
        <path
          d="M259 270 V219
             C259 203 269 194 283 194
             C297 194 307 203 307 219
             V270Z"
          fill="#6E9FCE"
          opacity=".65"
        />

        <path
          d="M267 270 V220
             C267 211 273 204 283 204
             C293 204 299 211 299 220
             V270Z"
          fill="#C6E1FA"
        />

        {/* Entrance door */}
        <path
          d="M275 270 V221
             C275 215 279 211 283 211
             C287 211 291 215 291 221
             V270Z"
          fill="#7BAAD6"
          opacity=".7"
        />

        {/* Architectural columns */}
        <g fill="#E0F0FF" stroke="#91BCE3" strokeWidth="1">
          <rect x="323" y="185" width="10" height="85" rx="2" />
          <rect x="368" y="185" width="10" height="85" rx="2" />
          <rect x="413" y="185" width="10" height="85" rx="2" />
        </g>

        <g fill="#F0F8FF">
          <rect x="319" y="181" width="18" height="5" rx="1" />
          <rect x="364" y="181" width="18" height="5" rx="1" />
          <rect x="409" y="181" width="18" height="5" rx="1" />
        </g>

        {/* Side building windows */}
        <g fill="#75A7D6" opacity=".7">
          <rect x="443" y="151" width="15" height="30" rx="3" />
          <rect x="466" y="157" width="12" height="27" rx="3" />
          <rect x="443" y="195" width="15" height="30" rx="3" />
          <rect x="466" y="201" width="12" height="27" rx="3" />
        </g>

        {/* Entrance stairs */}
        <g>
          <path d="M238 270 H434 V277 H238Z" fill="#A7C9EA" />
          <path d="M228 277 H446 V284 H228Z" fill="#C5DDF5" />
          <path d="M215 284 H460 V291 H215Z" fill="#9CBFE3" />
          <path d="M215 284 H460" stroke="#E7F4FF" strokeWidth="2" />
        </g>

        {/* Building side details */}
        <path
          d="M431 126 L484 141"
          stroke="#E2F1FF"
          strokeWidth="3"
        />

        <path
          d="M431 270 L484 265"
          stroke="#78A8D6"
          strokeWidth="2"
          opacity=".7"
        />

      </g>

      {/* Flag pole */}
      <g>
        <rect
          x="394"
          y="12"
          width="3.5"
          height="101"
          rx="1.7"
          fill="#83B2DE"
        />

        <circle cx="395.7" cy="11" r="3.5" fill="#B7D8F4" />

        {/* Algerian flag */}
        <g transform="translate(398 17)">
          <path
            d="M0 0 Q15 -3 27 2 L54 9 V43 Q25 34 0 38Z"
            fill="#FFFFFF"
            stroke="#8FB7DE"
            strokeWidth="1"
          />

          <path
            d="M0 0 Q14 -3 27 2 L27 38 Q14 34 0 38Z"
            fill="#006233"
          />

          {/* Crescent */}
          <path
            d="M36 10
               A11 11 0 1 0 36 32
               A8 8 0 1 1 36 10Z"
            fill="#D21034"
          />

          {/* Star */}
          <polygon
            points="40,13 42,18 47,18 43,21 44.5,26 40,23 35.5,26 37,21 33,18 38,18"
            fill="#D21034"
          />
        </g>
      </g>

      {/* Foreground landscape */}
      <path
        d="M0 287 Q100 268 200 286 Q330 268 520 285 V310 H0Z"
        fill="url(#govGround)"
      />

      {/* Soft landscape bushes */}
      <g fill="#A8CBEA" opacity=".6">
        <circle cx="100" cy="281" r="15" />
        <circle cx="118" cy="275" r="19" />
        <circle cx="138" cy="282" r="13" />
        <circle cx="181" cy="283" r="12" />
      </g>

    </svg>
  );
}
