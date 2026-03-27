import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="text-center bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-10 max-w-md w-full">
        <h1 className="text-7xl font-bold text-blue-600">404</h1>

        <h2 className="text-xl font-semibold mt-4 text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600 text-sm leading-relaxed">
         Sorry For In-Convienient The Page You Try To Find Not Available In Our Domain
        </p>

        <Link
          href="/"
          className="inline-block mt-6 px-6 py-3 rounded-xl text-white font-medium bg-blue-500/80 hover:bg-blue-600 transition"
        >
          Go to Home
        </Link>
      </div>
    </section>
  );
}
