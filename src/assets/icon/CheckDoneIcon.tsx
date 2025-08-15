type Props = {
  width?: number;
  height?: number;
};

const CheckDoneIcon = ({ width = 89, height = 95 }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 89 95"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_16468_16366)">
        <path
          d="M45 90.0311C65.9976 90.0311 83.0195 72.8649 83.0195 51.6894C83.0195 30.5138 65.9976 13.3477 45 13.3477C24.0024 13.3477 6.98047 30.5138 6.98047 51.6894C6.98047 72.8649 24.0024 90.0311 45 90.0311Z"
          fill="white"
        />
      </g>
      <path
        d="M44.5 82.952C65.2107 82.952 82 66.0204 82 45.1342C82 24.248 65.2107 7.31641 44.5 7.31641C23.7893 7.31641 7 24.248 7 45.1342C7 66.0204 23.7893 82.952 44.5 82.952Z"
        fill="#2ED87C"
      />
      <path
        opacity="0.4"
        d="M44.5 86.9885C67.4198 86.9885 86 68.2509 86 45.1369C86 22.0228 67.4198 3.28516 44.5 3.28516C21.5802 3.28516 3 22.0228 3 45.1369C3 68.2509 21.5802 86.9885 44.5 86.9885Z"
        fill="#2ED87C"
      />
      <path
        opacity="0.2"
        d="M44.5 90.012C69.0767 90.012 89 69.9199 89 45.1349C89 20.35 69.0767 0.257812 44.5 0.257812C19.9233 0.257812 0 20.35 0 45.1349C0 69.9199 19.9233 90.012 44.5 90.012Z"
        fill="#2ED87C"
      />
      <path
        d="M40.832 53.8413C43.3049 50.5025 45.6485 47.3391 47.9879 44.1736C51.5368 39.3754 55.0844 34.5786 58.6305 29.7833C59.5892 28.5 60.9084 28.1577 62.1555 28.84C63.6401 29.6549 63.9434 31.4067 62.7917 32.9616C58.516 38.7651 54.2332 44.5636 49.9433 50.357L42.219 60.8119C41.9879 61.122 41.7482 61.4257 41.4237 61.847C40.9995 61.4193 40.5966 61.0471 40.2127 60.6557C35.8366 56.2012 31.4612 51.7459 27.0864 47.2899C26.4078 46.6033 25.9115 45.8505 26.0133 44.8431C26.1151 43.8357 26.6368 43.0229 27.6188 42.6443C28.1092 42.4262 28.6553 42.3698 29.1793 42.4831C29.7033 42.5964 30.1785 42.8736 30.5372 43.2753C33.2717 46.0601 36.0055 48.8449 38.7386 51.6297C39.4152 52.3099 40.0578 53.0178 40.832 53.8413Z"
        fill="white"
      />
      <defs>
        <filter
          id="filter0_d_16468_16366"
          x="2.98047"
          y="9.34766"
          width="84.0391"
          height="84.6836"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_16468_16366"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_16468_16366"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default CheckDoneIcon;
