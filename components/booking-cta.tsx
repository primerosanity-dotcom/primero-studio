"use client";

import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowButton } from "@/components/ui/arrow-button";
import { BookingModal, type BookingSummary } from "@/components/booking-modal";

/**
 * The page's first CTA ("Umów ten pakiet" / "Umów wizytę") — opens the
 * booking popup in place. The href stays as the no-JS fallback (the form at
 * the bottom of the page).
 */
export function BookingCta({
  children,
  summary,
  deliveryEnabled,
  fallbackUrl,
  href = "#kontakt-form",
  className,
}: {
  children: React.ReactNode;
  /** Package / service the visitor is looking at; omit for a general enquiry. */
  summary?: BookingSummary;
  deliveryEnabled: boolean;
  fallbackUrl: string;
  href?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  // Rendered inside animated (transformed) wrappers, which would trap a
  // position:fixed modal — portal it to <body> once in the browser.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <>
      <ArrowButton
        href={href}
        tone="dark"
        className={className}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </ArrowButton>
      {mounted &&
        createPortal(
          <BookingModal
            open={open}
            onClose={() => setOpen(false)}
            summary={summary}
            deliveryEnabled={deliveryEnabled}
            fallbackUrl={fallbackUrl}
          />,
          document.body,
        )}
    </>
  );
}
