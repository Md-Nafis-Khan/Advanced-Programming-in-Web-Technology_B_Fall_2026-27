import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <nav aria-label="Main navigation">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course Detail</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
