function Quote() {
  return (
    <section className="bg-[#0f1117] relative overflow-hidden">
      {/* Subtle decorative arc — purely CSS, no images */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -bottom-40 h-[480px] w-[480px] rounded-full border border-white/5"
      />

      <div className="container py-24 md:py-36 lg:py-48">
        <div className="mx-auto max-w-4xl text-center">
          {/* Opening quotation mark */}
          <span
            aria-hidden="true"
            className="mb-6 block font-heading text-[6rem] leading-none text-primary/40 select-none md:text-[8rem]"
          >
            &ldquo;
          </span>

          <blockquote>
            <p className="font-heading text-2xl font-bold leading-snug tracking-tight text-white md:text-4xl xl:text-5xl">
              Overcoming poverty is not a task of charity, it is an act of
              justice.
            </p>
            <footer className="mt-8 flex flex-col items-center gap-2">
              {/* Primary accent line */}
              <span className="mb-3 block h-px w-10 bg-primary" aria-hidden="true" />
              <cite className="not-italic text-sm font-semibold uppercase tracking-[0.2em] text-white/60 md:text-base">
                Nelson Mandela
              </cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default Quote;
