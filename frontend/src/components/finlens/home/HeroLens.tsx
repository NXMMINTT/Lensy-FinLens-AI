import Image from "next/image";

/**
 * Hero object: a magnifier with a red handle standing on a pedestal (decorative, the "lens" in FinLens).
 * Sized by height so the whole hero fits one screen.
 */
export function HeroLens() {
  return (
    <Image
      src="/hero/lens-stand.png"
      alt=""
      width={637}
      height={1217}
      priority
      sizes="(min-width: 1024px) 300px, 56vw"
      className="relative z-10 h-[min(108vw,420px)] w-auto select-none drop-shadow-[0_40px_60px_rgb(var(--shadow)/0.6)] lg:h-[min(560px,calc(100svh_-_300px))]"
    />
  );
}
