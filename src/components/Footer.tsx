export function Footer() {
  return (
    <footer id="protocol" className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/35 sm:flex-row">
        <p>
          Rates provided by{' '}
          <a
            href="https://www.exchangerate-api.com"
            target="_blank"
            rel="noreferrer"
            className="text-white/55 underline decoration-white/20 underline-offset-4 hover:text-flux-cyan"
          >
            ExchangeRate-API
          </a>
          . For informational purposes only — not financial advice.
        </p>
        <p>© {new Date().getFullYear()} FLUX Protocol</p>
      </div>
    </footer>
  );
}
