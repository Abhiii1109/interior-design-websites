interface QuietFooterProps {
  onNavigate: (sectionId: string) => void;
}

export function QuietFooter({ onNavigate }: QuietFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#090A0B] pt-14 pb-10 text-[#9C9E98]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-none tracking-[-0.03em] text-[#F7F7F5] transition-colors hover:text-[#9FC2BA]"
          >
            Solvang Atelier
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            {[
              { id: 'daylight', label: 'Daylight' },
              { id: 'projects', label: 'Exhibition' },
              { id: 'philosophy', label: 'Materials' },
              { id: 'process', label: 'Process' },
              { id: 'studio', label: 'Studio' },
              { id: 'consultation', label: 'Consultation' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="transition-colors hover:text-[#F7F7F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#7E807A] sm:flex-row sm:items-center">
          <p>Interior architecture crafted in Copenhagen &amp; Kyoto</p>
          <p>© {new Date().getFullYear()} Solvang Atelier</p>
        </div>
      </div>
    </footer>
  );
}
