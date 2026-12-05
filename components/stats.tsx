function Stats() {
  return (
    <section className="bg-[#181C26]">
      <div className="pt-10 pb-12 md:py-15 lg:py-17.5 xl:py-20">
        <div className="container">
          <h2 className="text-white text-lg">Our Impact</h2>
          <div className="mt-10 flex flex-col lg:flex-row gap-6">
            <div className="relative w-full">
              <div className="text-center md:text-start py-5 text-white">
                <span className="text-5xl lg:text-[55px] font-light">500+</span>
                <p className="text-lg leading-normal mt-2">
                  Young people reached through mentorship, skills training, and
                  community programmes since our founding in 2025.
                </p>
              </div>
            </div>
            <div className="relative w-full">
              <div className="text-center md:text-start py-5 text-white">
                <span className="text-5xl lg:text-[55px] font-light">60%</span>
                <p className="text-lg leading-normal mt-2">
                  Of our programme participants are young women, reflecting our
                  commitment to gender equity at the centre of everything we do.
                </p>
              </div>
            </div>
            <div className="relative w-full">
              <div className="text-center md:text-start py-5 text-white">
                <span className="text-5xl lg:text-[55px] font-light">3</span>
                <p className="text-lg leading-normal mt-2">
                  Focus communities currently served across Ghana, with plans to
                  expand soon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
