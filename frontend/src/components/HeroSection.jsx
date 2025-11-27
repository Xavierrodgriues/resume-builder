const HeroSection = () => (
  <section className="bg-gradient-to-b from-blue-50 to-white py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          Build a Professional Resume in Minutes
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Create a standout resume with our professional templates. Get expert content suggestions and build a resume that gets you hired.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="rounded-md bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg hover:bg-blue-700">
            Start Building Your Resume
          </button>
          <button className="rounded-md border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50">
            View Examples
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;

