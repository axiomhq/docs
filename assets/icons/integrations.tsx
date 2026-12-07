import type { SVGProps } from "react";

export function IntegrationsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M4 1.25v3m4-3v3M2.5 4.25h7M3.25 4.25v2a2.75 2.75 0 0 0 5.5 0v-2M6 9v1.75"
        stroke="currentColor"
        strokeWidth=".85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
