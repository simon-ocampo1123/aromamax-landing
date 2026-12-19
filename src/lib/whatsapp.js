import { WHATSAPP_NUMBER } from "../data/aromas";

export const waLink = (text = "Hola AromaMax, quiero información sobre sus aromatizadores.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
