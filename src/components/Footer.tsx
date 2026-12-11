import { OctiLogo } from './OctiLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#F6F7FC]/8 py-12">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-base font-bold text-[#F6F7FC]"
          >
            <OctiLogo className="h-6 w-auto shrink-0" bodyFill="#F6F7FC" eyeFill="#070914" />
            <span>Octi the Space Octopus</span>
          </a>
          <p className="mt-1.5 text-xs text-[#A4AEC8]">
            Small-batch 3D-printed cosmic friends · Printed one drop at a time
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-xs text-[#A4AEC8]"
        >
          <a href="#signup" className="transition-colors hover:text-[#F6F7FC]">
            Drop List
          </a>
          <a href="#origin" className="transition-colors hover:text-[#F6F7FC]">
            Story
          </a>
          <a href="#gallery" className="transition-colors hover:text-[#F6F7FC]">
            Gallery
          </a>
          <a href="#bench" className="transition-colors hover:text-[#F6F7FC]">
            Print Bed
          </a>
          <a
            href="mailto:info@octi.space"
            className="transition-colors hover:text-[#84F28B]"
          >
            info@octi.space
          </a>
          <span aria-hidden="true" className="text-[#F6F7FC]/20">
            |
          </span>
          <span className="tabular-nums">© 2026 Octi</span>
        </nav>
      </div>
    </footer>
  );
}
