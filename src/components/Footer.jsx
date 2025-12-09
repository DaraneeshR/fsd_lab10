export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 text-center py-6 mt-20">
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="text-white font-semibold">GymFit</span>. All rights reserved.
      </p>
    </footer>
  );
}
