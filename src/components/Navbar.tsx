import Link from "next/link";
import { Orbit } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/missions", label: "Missions" },
  { href: "/astronauts", label: "Astronauts" },
  { href: "/satellites", label: "Satellites" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-[#040914]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-cyan-300 transition hover:text-cyan-200">
          <Orbit className="h-6 w-6" />
          <span className="text-lg font-bold tracking-wider text-white">SPACETRACK</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
