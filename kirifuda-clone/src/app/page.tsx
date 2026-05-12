import SmoothScroll from "@/components/layout/SmoothScroll";
import Hero from "@/components/layout/Hero";
import Works from "@/components/layout/Works";
import About from "@/components/layout/About";
import CustomCursor from "@/components/ui/CustomCursor";
import WebGLBackground from "@/components/canvas/WebGLBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <CustomCursor />
      <WebGLBackground />

      <SmoothScroll>
        <Hero />
        <Works />
        <About />

        {/* Simple Footer */}
        <footer className="relative w-full py-24 px-4 md:px-8 z-10 bg-black text-center flex flex-col items-center justify-center gap-8 border-t border-white/10">
          <div className="flex gap-8">
            <a href="#" className="text-sm tracking-widest uppercase hover:text-gray-400 transition-colors">Twitter</a>
            <a href="#" className="text-sm tracking-widest uppercase hover:text-gray-400 transition-colors">Facebook</a>
            <a href="#" className="text-sm tracking-widest uppercase hover:text-gray-400 transition-colors">Instagram</a>
          </div>
          <p className="text-xs text-gray-600 tracking-widest uppercase">
            © {new Date().getFullYear()} kirifuda inc.
          </p>
        </footer>
      </SmoothScroll>
    </main>
  );
}
