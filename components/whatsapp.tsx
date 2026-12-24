import { site } from "@/lib/site"

export function WhatsAppIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.97L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.03.88.9-2.95-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.4 4.1c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.75 2.8 4.32 3.82 2.13.84 2.57.67 3.03.63.46-.04 1.5-.61 1.7-1.2.21-.6.21-1.1.15-1.2-.06-.11-.23-.17-.48-.3-.25-.12-1.5-.74-1.73-.82-.23-.09-.4-.13-.57.12-.17.25-.65.82-.8.99-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.02-1.25a7.6 7.6 0 0 1-1.4-1.74c-.15-.25-.02-.39.11-.51.11-.11.25-.3.38-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43l-.5-.01Z" />
    </svg>
  )
}

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat with iFortigo on WhatsApp"
      className="fixed right-5 bottom-5 z-10 flex size-12 items-center justify-center rounded-full border border-white/20 bg-[#141518] text-white shadow-lg transition-colors outline-none hover:bg-[#2259c7] focus-visible:ring-3 focus-visible:ring-ring"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
