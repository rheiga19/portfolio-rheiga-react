import { Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
            Kontak
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100">
            Mari Berkolaborasi
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Tertarik berdiskusi mengenai administrasi server Linux, DevOps, atau
            pengembangan web? Kirimkan pesan Anda melalui formulir di samping.
          </p>
          <div className="space-y-2 pt-2 text-sm text-zinc-300">
            <div className="inline-flex items-center gap-3">
              <Mail className="w-4 h-4 text-zinc-400" />
              <a href="mailto:rheigaruhulqudus@gmail.com" className="hover:text-white transition-colors">
                rheigaruhulqudus@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-zinc-400" />
              <a href="mailto:rheigaruhulqudus@outlook.co.id" className="hover:text-white transition-colors">
                rheigaruhulqudus@outlook.co.id
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Nama
            </label>
            <input
              type="text"
              required
              placeholder="Nama Anda"
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="email@domain.com"
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Pesan
            </label>
            <textarea
              rows={4}
              required
              placeholder="Tulis pesan Anda..."
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors"
          >
            <Send className="w-4 h-4" />
            Kirim Pesan
          </button>
          {sent && (
            <p className="text-xs text-zinc-300 text-center pt-1">
              Pesan berhasil dikirim! Terima kasih.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
