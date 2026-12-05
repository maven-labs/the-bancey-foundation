function Mission() {
  return (
    <section id="mission">
      <div className="py-6 md:py-8 lg:py-12">
        <div className="container">
          <div className="flex flex-col">
            <div className="relative grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 border-t-3 border-foreground mb-4 md:mb-6 pt-2 lg:pt-8">
              <div className="col-span-full lg:col-span-3 text-xl md:text-[1.375rem] xl:text-[2rem] leading-6 md:leading-6.25 xl:leading-9 font-heading font-semibold">
                Our Mission
              </div>
              <div className="col-span-full lg:col-span-9">
                <p className="text-base lg:text-lg max-w-4xl">
                  To cultivate transformative leadership, advance environmental
                  sustainability, and create equitable opportunities — so that
                  every individual can thrive and contribute to a more just and
                  resilient future for all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Mission;
