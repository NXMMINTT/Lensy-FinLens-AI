"use client";

/** Sign out of FinLens and LINE (same as the header's button), then back to the home page. */
export function LogoutButton() {
  async function logout() {
    const { signOut } = await import("@/lib/liff");
    await signOut();
    window.location.assign("/");
  }
  return (
    <button
      type="button"
      onClick={logout}
      className="inline-flex min-h-[44px] items-center rounded-full border border-danger-line bg-danger-soft px-5 font-bold text-danger-ink hover:brightness-95"
    >
      ออกจากระบบ
    </button>
  );
}
