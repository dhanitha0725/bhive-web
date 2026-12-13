"use client";

import { useEffect, type RefObject } from "react";

/**
 * Light-dismiss fallback for browsers without the native `closedby` attribute.
 *
 * `closedby="any"` is the declarative way to let a modal dialog close when the
 * backdrop is clicked. Safari does not support it yet, so this hook reproduces
 * the behaviour with pointer events. It is a no-op wherever `closedBy` exists.
 *
 * Press and release must both happen outside the dialog, so a text-selection
 * drag that ends on the backdrop does not accidentally dismiss the dialog.
 * Closing goes through `dialog.close()` so the native `close` event (and the
 * focus return to the invoker) still runs.
 */
export function useDialogLightDismiss(dialogRef: RefObject<HTMLDialogElement | null>) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      const shouldClose = pressedOutside && isOutside(event);
      pressedOutside = false;
      if (shouldClose) dialog.close();
    };

    const handlePointerCancel = () => {
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    dialog.addEventListener("pointercancel", handlePointerCancel);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
      dialog.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, [dialogRef]);
}
