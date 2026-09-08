export function Footer() {
  return (
    <footer className="relative border-t border-blue-light/[0.12] bg-navy-deep">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-12 text-sm text-steel md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            {/* Water splash */}
            <path d="M12 4.5 V1.8" stroke="#5CC0F2" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8.6 5.2 L7.4 3" stroke="#5CC0F2" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M15.4 5.2 L16.6 3" stroke="#5CC0F2" strokeWidth="1.6" strokeLinecap="round" />
            {/* Roof */}
            <path d="M4 12.5 L12 5.5 L20 12.5" stroke="#50B94E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {/* House body */}
            <path d="M6.5 11.5 V20 H17.5 V11.5" stroke="#50B94E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {/* Window */}
            <path d="M10 14.2 H14 V17.4 H10 Z" stroke="#50B94E" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="text-accent">Roof Academy Ltd</span>
          <span className="text-steel/60">· Birmingham, UK</span>
        </div>
        <div className="flex items-center gap-6">
          <a className="transition-colors hover:text-accent" href="#services">
            Services
          </a>
          <a className="transition-colors hover:text-accent" href="#credentials">
            Credentials
          </a>
          <a className="transition-colors hover:text-accent" href="#contact">
            Contact
          </a>
        </div>
        <div className="text-steel/70">
          © {new Date().getFullYear()} Roof Academy Ltd
        </div>
      </div>
    </footer>
  );
}
