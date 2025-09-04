export default function Footer() {
  return (
    <footer className="bg-background/50 border-t backdrop-blur-sm">
      <div className="text-muted-foreground container flex flex-col items-center justify-between gap-6 py-8 text-sm sm:flex-row">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} <span className="font-medium">Embarkae</span>. Todos os
          direitos reservados.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          <a className="hover:text-foreground transition-colors" href="#features">
            Recursos
          </a>
          <a className="hover:text-foreground transition-colors" href="#faq">
            FAQ
          </a>
          <a className="hover:text-foreground transition-colors" href="#">
            Termos
          </a>
          <a className="hover:text-foreground transition-colors" href="#">
            Privacidade
          </a>
        </nav>
      </div>
    </footer>
  );
}
