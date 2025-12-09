import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/home-gym.jpeg"
            alt="Modern gym interior"
            fill
            priority
            className="object-cover opacity-50 blur-[2px]"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="max-w-3xl text-white animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl">
            Welcome to <span className="text-blue-400">GymFit</span> 💪
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-200">
            Train harder, get stronger — your fitness journey starts now.  
            No excuses. Just results.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <button className="px-10 py-4 text-lg font-semibold rounded-xl text-white 
              bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg hover:from-blue-600 hover:to-blue-800 
              transition-all duration-300 active:scale-95">
              Join Now
            </button>

            <button className="px-10 py-4 text-lg font-semibold rounded-xl border border-white/60 
              hover:bg-white/20 transition-all duration-300 active:scale-95 shadow-lg">
              Explore Workouts
            </button>
          </div>
        </div>
      </section>


      {/* ================= FEATURE SECTION ================= */}
      <section className="bg-white py-16 px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          Choose Your <span className="text-blue-600">Training Focus</span>
        </h2>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Whether you're new or advanced — we have the perfect program for you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-10">
          {["Strength", "Cardio", "Functional", "Weight Loss", "Muscle Gain", "CrossFit"].map((item, i) => (
            <div key={i}
              className="p-6 bg-gray-100 hover:bg-blue-600 hover:text-white transition-all rounded-xl shadow-md cursor-pointer text-lg font-semibold"
            >
              {item}
            </div>
          ))}
        </div>
      </section>


      {/* ================= STATS ================= */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-6">
          {[
            { n: "500+", label: "Active Members" },
            { n: "50+", label: "Trainers" },
            { n: "120+", label: "Programs" },
            { n: "⭐ 5.0", label: "Rating" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-4xl font-bold">{stat.n}</span>
              <span className="text-gray-200">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>


      {/* ================= MEMBERSHIP ================= */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          Membership <span className="text-blue-600">Plans</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-10">
          <div className="p-10 border rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-2xl font-bold">Basic</h3>
            <p className="text-gray-500">₹999/month</p>
            <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800">
              Choose Plan
            </button>
          </div>

          <div className="p-10 border rounded-2xl shadow-xl bg-blue-600 text-white">
            <h3 className="text-2xl font-bold">Premium ⭐</h3>
            <p>₹1999/month</p>
            <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-200">
              Choose Plan
            </button>
          </div>
        </div>
      </section>


      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-gray-100 py-16 text-center px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          What Our Members Say ❤️
        </h2>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mt-10">
          {[
            "“GymFit changed my life. I lost 12kg and gained confidence.” – Arjun",
            "“Best trainers and equipment. Love the atmosphere.” – Sneha",
          ].map((t, i) => (
            <p key={i} className="bg-white p-6 rounded-xl shadow-md text-gray-700">
              {t}
            </p>
          ))}
        </div>
      </section>


      {/* ================= FINAL CTA ================= */}
      <section className="py-20 bg-black text-white text-center">
        <h2 className="text-4xl font-bold">Ready to Start Your Journey?</h2>
        <button className="mt-8 px-12 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-xl font-semibold">
          Join GymFit Today 🚀
        </button>
      </section>

    </main>
  );
}
