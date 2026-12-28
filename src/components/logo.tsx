/* eslint-disable @next/next/no-img-element */

/**
 * Brand logo: the official lotus mark (public/brand/logo-mark.*) beside the
 * "LOTUS / DIGITAL TECHNOLOGY" lettering, set as live text so it stays sharp at every size.
 * `lightSrc` is an optional alternative mark for dark backgrounds.
 */
export function Logo({
  src,
  lightSrc,
  onDark = false,
  className = "",
}: {
  src: string | null;
  lightSrc: string | null;
  onDark?: boolean;
  className?: string;
}) {
  const mark = (onDark && lightSrc) || src;

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {mark ? (
        <img src={mark} alt="" width={398} height={240} className="h-9 w-auto shrink-0 sm:h-11" />
      ) : (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <linearGradient id="lg-mark" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#1769E0" />
              <stop offset="0.5" stopColor="#12BFE0" />
              <stop offset="1" stopColor="#8429D8" />
            </linearGradient>
          </defs>
          {[-56, -28, 0, 28, 56].map((r) => (
            <path
              key={r}
              d="M20 34 C 26 26, 26 14, 20 6 C 14 14, 14 26, 20 34 Z"
              fill="url(#lg-mark)"
              fillOpacity={r === 0 ? 0.95 : 0.55}
              transform={`rotate(${r} 20 34)`}
            />
          ))}
        </svg>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-logo text-[1.4rem] font-extrabold tracking-[0.16em] sm:text-[1.7rem] ${
            onDark ? "text-white" : "text-[#101A3A]"
          }`}
          style={{ marginRight: "-0.16em" }}
        >
          LOTUS
        </span>
        <span
          className={`mt-1 flex items-center gap-1 sm:mt-1.5 sm:gap-1.5 ${onDark ? "text-[#CDB0F7]" : "text-[#8429D8]"}`}
        >
          <span aria-hidden="true" className="h-px flex-1 bg-current" />
          <span className="whitespace-nowrap font-logo-sub text-[0.36rem] font-semibold uppercase tracking-[0.2em] sm:text-[0.44rem]">
            Digital Technology
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-current" />
        </span>
      </span>
    </span>
  );
}
