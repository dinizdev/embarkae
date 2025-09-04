import Logo from "@/components/brand/logo";
import ModeToggle from "@/components/theme/mode-toggle";

export default function Header() {
  return (
    <header className="bg-background/70 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Logo />

        {/* Navegação */}
        <nav className="flex items-center gap-4 text-sm font-medium">
          <a href="#features" className="transition-colors hover:text-[rgb(var(--primary))]">
            Recursos
          </a>
          <a href="#faq" className="transition-colors hover:text-[rgb(var(--primary))]">
            FAQ
          </a>
          <a
            href="#inscreva"
            className="rounded-md bg-[#FF6B00] px-4 py-2 font-medium text-white shadow-sm transition-colors hover:bg-[#e66000]"
          >
            Quero acesso
          </a>
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
