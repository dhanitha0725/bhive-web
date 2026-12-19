"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { InquiryPanel } from "@/components/sections/inquiry-panel";
import { useDialogLightDismiss } from "@/components/ui/use-dialog-light-dismiss";
import type { ConsultationOptions } from "@/components/providers/consultation-provider";

export function ConsultationDialog({ request, onClose }: { request: ConsultationOptions | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (request && dialog && !dialog.open) dialog.showModal();
  }, [request]);

  useDialogLightDismiss(dialogRef);

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      closedby="any"
      className="consultation-dialog m-auto w-[calc(100%-1rem)] max-w-5xl max-h-[calc(100dvh-1rem)] overflow-hidden rounded-2xl border border-border bg-surface-pearl p-0 text-ink shadow-xl backdrop:bg-navy-900/60 sm:w-[calc(100%-2rem)] sm:max-h-[calc(100dvh-2rem)]"
    >
      <button
        type="button"
        aria-label="Close request dialog"
        onClick={closeDialog}
        className="absolute top-1 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 sm:right-4 md:top-4"
      >
        <X aria-hidden="true" className="size-5" />
      </button>
      <div
        data-lenis-prevent
        className="max-h-[calc(100dvh-1rem)] overflow-x-hidden overflow-y-auto overscroll-contain sm:max-h-[calc(100dvh-2rem)]"
      >
        {request && (
          <InquiryPanel
            showChatPreview
            type={request.type ?? "consultation"}
            titleId={titleId}
            descriptionId={descriptionId}
            title={request.title}
            description={request.subtitle}
            onPrivacyNavigate={closeDialog}
          />
        )}
      </div>
    </dialog>
  );
}
