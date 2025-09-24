export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center px-6">
      <h1 className="text-5xl font-bold mb-6">Stay Fit</h1>
      <p className="text-lg max-w-2xl">
        Workout plans, diet guides, and motivation to keep you healthy and strong.
      </p>
      <button className="mt-6 bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
        Join Now
      </button>
    </div>
  );
}
