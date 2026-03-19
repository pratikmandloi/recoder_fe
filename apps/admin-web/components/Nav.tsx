import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/meetings", label: "Meetings" },
  { href: "/jobs", label: "Jobs" },
  { href: "/recordings", label: "Recordings" },
];

export const Nav = () => {
  return (
    <nav className="mb-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};
