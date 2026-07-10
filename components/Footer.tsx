export function Footer() {
  return (
    <footer className="relative border-t border-blue-light/[0.12] bg-navy-deep">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-12 text-sm text-steel md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M3 13 L12 4 L21 13"
              stroke="#B1C0DA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 12 V20 H18 V12"
              stroke="#B1C0DA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.55"
            />
          </svg>
          <span className="text-white">Roof Academy Ltd</span>
          <span className="text-steel/60">· Birmingham, UK</span>
        </div>
        <div className="flex items-center gap-6">
          <a className="transition-colors hover:text-white" href="#services">
            Services
          </a>
          <a className="transition-colors hover:text-white" href="#credentials">
            Credentials
          </a>
          <a className="transition-colors hover:text-white" href="#contact">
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
