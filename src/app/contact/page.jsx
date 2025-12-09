export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
        Contact Us 📩
      </h1>

      <form className="space-y-6 bg-white p-10 rounded-2xl shadow-lg border">
        <input type="text" placeholder="Full Name" className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="email" placeholder="Email" className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <textarea placeholder="Message..." rows="5" className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>

        <button className="w-full py-4 text-lg font-semibold rounded-lg 
        bg-gradient-to-r from-blue-600 to-blue-800 text-white 
        hover:from-blue-700 hover:to-blue-900 transition shadow-xl active:scale-95">
          Submit
        </button>
      </form>
    </section>
  );
}
