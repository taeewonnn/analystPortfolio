import Link from 'next/link';

export default function Home() {
return (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center">
    <section className="px-6 md:px-12 text-center">
      
      {/* Name */}
      <h1
        className="text-5xl md:text-7xl font-bold mb-6 leading-tight fade-in-up"
        style={{ animationDelay: "0.1s", opacity: 0 }}
      >
        Tae Won
      </h1>

      {/* Button */}
      <Link
        href="/about"
        className="inline-block mt-4 px-10 py-4 text-lg font-medium border border-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 hover:scale-105 fade-in-up"
        style={{ animationDelay: "0.4s", opacity: 0 }}
      >
        Let’s get started
      </Link>

    </section>
  </div>
);
}
