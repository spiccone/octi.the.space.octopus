import { NAV_LINKS } from '../data/octiContent';
import { OctiLogo } from './OctiLogo';

interface NavbarProps {
  onJoinClick: () => void;
}

export function Navbar({ onJoinClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F6F7FC]/8 bg-[#070914]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-center gap-4 px-4 sm:justify-between sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-w-0 items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#F6F7FC] whitespace-nowrap transition-opacity duration-150 hover:opacity-85 sm:text-lg"
        >
          <OctiLogo className="h-7 w-auto shrink-0" bodyFill="#F6F7FC" eyeFill="#070914" />
          <span className="truncate">Octi the Space Octopus</span>
        </a>

        <div className="hidden sm:ml-auto sm:flex items-center gap-7 shrink-0">
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A4AEC8]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F6F7FC] hover:underline underline-offset-4 decoration-[#84F28B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onJoinClick}
            className="min-h-[40px] cursor-pointer rounded-full bg-[#84F28B] px-5 py-2 text-sm font-semibold text-[#070914] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9DF7A3]"
          >
            Join Drop List
          </button>
        </div>
      </div>
    </header>
  );
}
