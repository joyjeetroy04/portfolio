export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-2xl font-bold text-purple-500">
          JR
        </div>

        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
  <li>
    <a href="#" className="hover:text-purple-400 transition">
      Home
    </a>
  </li>

  <li>
    <a href="#about" className="hover:text-purple-400 transition">
      About
    </a>
  </li>

  <li>
    <a href="#projects" className="hover:text-purple-400 transition">
      Projects
    </a>
  </li>

  <li>
    <a href="#experience" className="hover:text-purple-400 transition">
      Experience
    </a>
  </li>

  <li>
    <a href="#skills" className="hover:text-purple-400 transition">
      Skills
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-purple-400 transition">
      Contact
    </a>
  </li>
</ul>

        <a
  href="/resume.pdf"
  target="_blank"
  className="border border-purple-500 px-4 py-2 rounded-lg hover:bg-purple-500 transition"
>
  Resume
</a>
      </div>
    </nav>
  );
}