export default function Footer() {
  return (
    <footer className="border-t border-[#1c2333] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono text-xs text-[#484f58]">
          <span className="text-cyan-400">~/</span>shiva.dev &copy; {new Date().getFullYear()}
        </div>
        <div className="font-mono text-xs text-[#484f58]">
          Designed & Built by{" "}
          <span className="text-[#8b949e]">Shiva Reddy</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs text-[#484f58]">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span>Available for hire</span>
        </div>
      </div>
    </footer>
  );
}
