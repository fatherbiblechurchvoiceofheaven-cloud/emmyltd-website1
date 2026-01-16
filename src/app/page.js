"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">
          Ekeno Emmanuel
        </h1>

        <nav>
          <ul className="flex space-x-6">
            <li className="hover:text-blue-700 cursor-pointer">Home</li>
            <li className="hover:text-blue-700 cursor-pointer">About</li>
            <li className="hover:text-blue-700 cursor-pointer">Services</li>
            <li className="hover:text-blue-700 cursor-pointer">Contact</li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Professional Web Developer
        </h2>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          I build modern, responsive, and business-focused websites that help
          individuals and companies grow online.
        </p>

        {/* WhatsApp Hero Button */}
        <a
          href="https://wa.me/2349039452044"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-blue-700 px-6 py-3 rounded font-semibold hover:bg-gray-100"
        >
          Contact Me
        </a>
      </section>

      {/* About Section */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
          I am a dedicated web developer with a strong focus on creating clean,
          responsive, and professional websites. I specialize in turning ideas
          into functional digital products using modern web technologies.
          <br /><br />
          My goal is to help businesses, startups, and individuals establish a
          strong online presence through well-structured, fast, and user-friendly
          websites. I pay close attention to performance, design, and usability
          to ensure every project delivers real value.
          <br /><br />
          Whether it is a simple business website or a more advanced web
          application, I approach every project with professionalism, clarity,
          and a results-driven mindset.
        </p>
      </section>

      {/* Services */}
      <section className="py-20 px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-white p-6 shadow rounded text-center">
          <h3 className="font-bold text-xl mb-2">Web Design</h3>
          <p>
            Clean, modern, and user-friendly designs that match your brand
            identity.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded text-center">
          <h3 className="font-bold text-xl mb-2">Web Development</h3>
          <p>
            Fast, secure, and scalable websites built with modern frameworks.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded text-center">
          <h3 className="font-bold text-xl mb-2">SEO & Optimization</h3>
          <p>
            Performance-optimized websites that load fast and rank better on
            search engines.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-100 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>

        <p className="mb-3">
          Email:{" "}
          <a
            href="mailto:ekenoendurance@gmail.com"
            className="text-blue-700 font-semibold"
          >
            ekenoendurance@gmail.com
          </a>
        </p>

        <p className="mb-6">
          Phone / WhatsApp:{" "}
          <a
            href="https://wa.me/2349038452044"
            className="text-blue-700 font-semibold"
          >
            09038452044
          </a>
        </p>

        {/* WhatsApp Contact Button */}
        <a
          href="https://wa.me/2349038452044"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800"
        >
          Contact Me
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 text-center">
        © 2026 Ekeno Emmanuel. All rights reserved.
      </footer>
    </main>
  );
}
