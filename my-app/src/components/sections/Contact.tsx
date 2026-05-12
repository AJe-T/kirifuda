'use client';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-8 min-h-screen relative z-10 bg-black text-white flex flex-col justify-between">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-20 text-center">
          Contact
        </h2>

        <div className="text-center space-y-8 max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl">
            新規案件のご相談・その他お問い合わせは、お手数ですがMailにてご連絡ください。折り返しご連絡させていただきます。
          </p>
          <p className="text-lg text-white/70">
            If you have any questions about new projects or other inquiries, please contact us by email. We will get back to you as soon as possible.
          </p>
          <a
            href="mailto:info@kirifuda.co.jp"
            className="inline-block text-3xl md:text-5xl font-bold tracking-tighter hover:text-white/50 transition-colors hover-target mt-12"
          >
            info@kirifuda.co.jp
          </a>
        </div>
      </div>

      <footer className="w-full flex justify-between items-center pt-12 mt-32 border-t border-white/20 text-xs uppercase tracking-widest text-white/50">
        <div>© 2024 kirifuda inc.</div>
        <div className="flex gap-4">
          <a href="#" className="hover-target hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover-target hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover-target hover:text-white transition-colors">Facebook</a>
        </div>
      </footer>
    </section>
  );
}
