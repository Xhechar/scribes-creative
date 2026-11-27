import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/lib/data/site-config";

/** Always-visible WhatsApp shortcut: quotes happen on WhatsApp, so keep it one tap away. */
export function WhatsAppFloat() {
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Scribes, I'd like a quote."
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-offset-4 sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden />
    </a>
  );
}