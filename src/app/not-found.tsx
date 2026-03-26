import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
      <h1 className="text-6xl font-bold text-blue-600 mb-4">404</h1>
      <p className="mt-4 text-lg text-gray-600 mb-6">
        Sorry For In-Convienient The Page You Try To Find Not Available In Our
        Domain
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Return Home
      </Link>
    </section>
  );
}
