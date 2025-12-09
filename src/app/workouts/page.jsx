export default function Workouts() {
  const workouts = [
    { name: "Chest" },
    { name: "Back" },
    { name: "Abs" },
    { name: "Legs" },
    { name: "Shoulders" },
    { name: "Cardio" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
        Workout Programs 🏋️‍♂️
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {workouts.map((w, index) => (
          <div
            key={index}
            className="p-8 text-center bg-white shadow-xl rounded-xl border border-gray-200 
            transition hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
          >
            <h2 className="text-xl font-semibold text-gray-800">{w.name}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}
