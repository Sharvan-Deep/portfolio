import { BrandMark } from "@/components/BrandMark";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050506] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <a href="#home" className="group">
          <BrandMark />
        </a>

        <nav aria-label="Footer" className="grid w-full grid-cols-3 gap-x-4 gap-y-3 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
          {portfolio.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs text-[#a8a4a0] transition-colors hover:text-[#f5f3f0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-[11px] text-[#7c7875]">
          © 2026 {portfolio.identity.name}
        </p>
      </div>
    </footer>
  );
}
