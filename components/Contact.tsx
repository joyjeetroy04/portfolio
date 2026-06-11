import { Mail, FileText } from "lucide-react";
<section id="contact" className="max-w-7xl mx-auto px-6 py-24"></section>
export default function Contact() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <h2 className="text-5xl font-bold mb-12">
        Let's Connect
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <a
          href="https://github.com/joyjeetroy04"
          target="_blank"
          className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500 transition"
        >
          <div className="text-2xl font-bold">GH</div>
          <h3 className="mt-4 font-semibold">
            GitHub
          </h3>
        </a>

        <a
          href="https://linkedin.com/in/joyjeetroy04"
          target="_blank"
          className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500 transition"
        >
          <div className="text-2xl font-bold">IN</div>
          <h3 className="mt-4 font-semibold">
            LinkedIn
          </h3>
        </a>

        <a
          href="mailto:joyjeetroy04@gmail.com"
          className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500 transition"
        >
          <Mail size={28} />
          <h3 className="mt-4 font-semibold">
            Email
          </h3>
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500 transition"
        >
          <FileText size={28} />
          <h3 className="mt-4 font-semibold">
            Resume
          </h3>
        </a>
      </div>
    </section>
  );
}