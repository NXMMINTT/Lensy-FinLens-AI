"use client";

/** Print the page (or save it as PDF from the print dialog). Hidden in the printout itself. */
export function PrintButton({ label = "พิมพ์ / บันทึกเป็น PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[44px] items-center rounded-full bg-gold px-5 font-bold text-obsidian hover:bg-gold-dark print:hidden"
    >
      {label}
    </button>
  );
}
