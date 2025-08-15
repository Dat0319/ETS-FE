import type { SVGProps } from "react";
const SvgChevronLeft = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 9 16"
    {...props}
  >
    <path
      fill="#fff"
      d="M8.707 1.695A1 1 0 0 0 7.293.28l-7 7a1 1 0 0 0 0 1.414l7 7a1 1 0 0 0 1.414-1.414L2.414 7.988z"
    />
  </svg>
);
export default SvgChevronLeft;
