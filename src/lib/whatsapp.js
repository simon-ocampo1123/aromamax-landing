import { WHATSAPP_NUMBER } from "../data/aromas";

const SAFE_NUMBER = String(WHATSAPP_NUMBER).replace(/\D/g, "");

export const waLink = (text = "Hola AromaMax, quiero información sobre sus aromatizadores.") =>
  `https://wa.me/${SAFE_NUMBER}?text=${encodeURIComponent(String(text))}`;
