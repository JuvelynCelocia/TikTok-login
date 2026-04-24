import Image from "next/image";
import LoginModal from "./components/login";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <main className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden"></main>
      </div>

      {/* Dark Gradient Overlay (TikTok style) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>

      {/* Glow effect (optional TikTok vibe) */}
      <div className="absolute w-[400px] h-[400px] bg-pink-500/20 blur-[120px] rounded-full top-10 left-10"></div>
      <div className="absolute w-[300px] h-[300px] bg-cyan-400/20 blur-[120px] rounded-full bottom-10 right-10"></div>

      {/* Modal */}
      <div className="relative z-10 w-full max-w-[420px] mx-auto px-6">
        <LoginModal />
      </div>

    </main>
  );
}