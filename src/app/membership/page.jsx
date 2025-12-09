export default function Membership() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
        Membership Plans 💳
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Basic Plan */}
        <div className="p-10 border rounded-2xl shadow-lg bg-white text-center hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Basic</h2>
          <p className="text-3xl font-semibold text-gray-700">$19<span className="text-lg">/month</span></p>

          <button className="mt-6 w-full py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition shadow-md">
            Choose
          </button>
        </div>

        {/* Premium */}
        <div className="p-10 border rounded-2xl shadow-lg bg-gradient-to-br from-yellow-100 via-white to-yellow-200 text-center hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Premium ⭐</h2>
          <p className="text-3xl font-semibold">$39<span className="text-lg">/month</span></p>

          <button className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md">
            Choose
          </button>
        </div>
      </div>
    </section>
  );
}
