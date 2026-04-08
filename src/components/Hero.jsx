const Hero = () => {
  return (
    <section className="flex items-center justify-between px-20 py-24 bg-[#f5f6f8] min-h-screen">
      {/* Left Content */}
      <div className="max-w-2xl">
        <span className="bg-gray-200 text-gray-700 px-5 py-2 rounded-full text-sm font-medium">
          Document verification service
        </span>

        <h1 className="text-6xl font-extrabold mt-8 leading-[1.1] text-gray-900">
          Get to know clients with faster document verification
        </h1>

        <p className="mt-8 text-gray-600 text-lg leading-relaxed max-w-xl">
          Streamline user checks by authenticating documents from over 220
          countries and territories, no matter the language or format.
        </p>

        <button className="mt-10 bg-blue-600 text-white px-10 py-4 rounded-2xl text-lg font-medium hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg">
          Get started →
        </button>
      </div>

      {/* Right Side Card */}
      <div className="relative">
        <div className="w-[420px] h-[260px] bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">
          <h3 className="font-semibold text-lg mb-6 text-gray-800">
            Identity card
          </h3>

          <div className="flex gap-6">
            {/* Image Added Here */}
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="ID profile"
              className="w-24 h-24 rounded-xl object-cover"
            />

            <div className="text-sm text-gray-600 space-y-2">
              <p>
                <strong>Name:</strong> Andrew Clark
              </p>
              <p>
                <strong>ID:</strong> 2438316
              </p>
              <p>
                <strong>Country:</strong> France
              </p>
              <p>
                <strong>Expires:</strong> 07/14/2023
              </p>
            </div>
          </div>
        </div>

        {/* Background layer */}
        <div className="absolute -bottom-8 -right-8 w-[420px] h-[260px] bg-gray-200 rounded-2xl -z-10"></div>
      </div>
    </section>
  );
};

export default Hero;
