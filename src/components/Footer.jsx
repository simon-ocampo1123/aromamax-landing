import { Logo } from "./Navbar";
import { waLink } from "../lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-carbon py-12 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center md:flex-row md:justify-between md:text-left">
        <Logo light />
        <p className="text-sm">Aromatizadores premium de 70 ml • Hogar & Auto</p>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a AromaMax por WhatsApp"
          className="text-sm font-semibold text-gold hover:underline"
        >
          Escríbenos por WhatsApp
        </a>
      </div>
      <p className="mt-8 text-center text-xs text-white/40">© {new Date().getFullYear()} AromaMax. Todos los derechos reservados.</p>
    </footer>
  );
}
