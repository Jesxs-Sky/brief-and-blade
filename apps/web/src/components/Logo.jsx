import { useId } from "react";

export function Logo({ variant = "default", compact = false, size = 32 }) {
  const uid = useId().replace(/:/g, "");
  const topClipId = `bb-top-${uid}`;
  const bottomClipId = `bb-bottom-${uid}`;

  const primaryFill =
    variant === "reversed"
      ? "#FDFBF7"
      : variant === "mono"
      ? "currentColor"
      : "#1F1B16";

  const showAccentBlade = variant === "default" || variant === "reversed";

  return (
    <span className="inline-flex items-center gap-2.5 leading-none select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        width={size}
        height={size}
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <clipPath id={topClipId}>
            <polygon points="0,0 256,0 256,42 0,196" />
          </clipPath>
          <clipPath id={bottomClipId}>
            <polygon points="0,210 256,56 256,256 0,256" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${topClipId})`} transform="translate(4, -2.3)">
          <path
            fill={primaryFill}
            fillRule="evenodd"
            d="M72 34 H138 A43 43 0 0 1 138 120 H72 Z M102 58 V96 H135 A19 19 0 0 0 135 58 Z"
          />
        </g>

        <g clipPath={`url(#${bottomClipId})`} transform="translate(-4, 2.3)">
          <path
            fill={primaryFill}
            fillRule="evenodd"
            d="M72 122 H142 A49 49 0 0 1 142 222 H72 Z M102 146 V198 H139 A26 26 0 0 0 139 146 Z"
          />
        </g>

        {showAccentBlade && (
          <polygon points="38,178 216,70 218,73 40,183" fill="#B83524" />
        )}
      </svg>

      {!compact && (
        <span
          className="font-semibold tracking-tight text-[17px]"
          style={{ color: primaryFill }}
        >
          Brief{" "}
          <span style={{ color: showAccentBlade ? "#B83524" : "inherit" }}>
            &amp;
          </span>{" "}
          Blade
        </span>
      )}
    </span>
  );
}