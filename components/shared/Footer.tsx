import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0A] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-3.5 w-3.5 text-white" fill="white" />
            </div>
            <span className="text-base font-bold text-text-base">
              HU<span className="text-primary-light">app</span>
            </span>
          </div>

          <p className="text-center text-sm text-text-muted">
            © {new Date().getFullYear()} HUapp. Todos os direitos reservados. O ecossistema inteligente para serviços automotivos.
          </p>

          <div className="flex items-center gap-5 text-sm text-text-muted">
            <a href="#" className="transition-colors hover:text-text-base">Privacidade</a>
            <a href="#" className="transition-colors hover:text-text-base">Termos</a>
            <a href="#" className="transition-colors hover:text-text-base">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
