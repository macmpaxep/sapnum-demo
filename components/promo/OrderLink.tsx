"use client";

import { ORDER_URL } from "@/lib/offer";
import { offerValue, track } from "@/lib/pixel";

// Открывает WhatsApp: это и начало оформления, и обращение.
export default function OrderLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a
      href={ORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        track("InitiateCheckout", offerValue);
        track("Contact");
      }}
    >
      {children}
    </a>
  );
}
