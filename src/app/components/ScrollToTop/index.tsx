
"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

export default function ScrollToTop() {
  return (
    <div className="fixed bottom-8 right-8 z-999">
      <Link
        href="https://wa.me/211922436922"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#1DA851]"
      >
        <Icon
          icon="logos:whatsapp-icon"
          className="text-3xl"
        />
      </Link>
    </div>
  );
}
