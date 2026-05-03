function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <p className="font-heading text-2xl font-bold text-white">Booklio</p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            A polished local-services marketplace built for trustworthy bookings, provider growth,
            and smooth customer experiences.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-slate-400">
          <p>Customer-friendly UI, provider workflows, and deploy-ready architecture.</p>
          <p>Copyright 2026 Booklio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
