// src/components/Modal.tsx
import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
};

export default function Modal({ isOpen, onClose, children, ariaLabel = "Dialog" }: ModalProps) {
  const elRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const modalRootId = "modal-root";

  // Create modal root if not present
  useEffect(() => {
    let root = document.getElementById(modalRootId);
    if (!root) {
      root = document.createElement("div");
      root.id = modalRootId;
      document.body.appendChild(root);
    }
    elRef.current = document.createElement("div");
    return () => {
      if (elRef.current && root) root.removeChild(elRef.current);
    };
  }, []);

  // Mount/unmount portal node
  useEffect(() => {
    if (!elRef.current) return;
    const root = document.getElementById(modalRootId);
    if (!root) return;
    root.appendChild(elRef.current);
    return () => {
      if (elRef.current && root.contains(elRef.current)) root.removeChild(elRef.current);
    };
  }, []);

  // Lock scroll, save and restore focus, ESC key
  useEffect(() => {
    if (!isOpen) return;

    // Save and focus
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const focusable = elRef.current?.querySelector<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
    setTimeout(() => focusable?.focus(), 0); // focus first control in modal (slight delay)

    // Lock background scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // ESC key handler
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // basic focus trap: prevent tab leaving modal
      if (e.key === "Tab" && elRef.current) {
        const focusableEls = Array.from(
          elRef.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])"
          )
        ).filter(Boolean);

        if (focusableEls.length === 0) return;

        const first = focusableEls[0];
        const last = focusableEls[focusableEls.length - 1];

        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
      // restore focus
      previouslyFocused.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !elRef.current) return null;

  const modalContent = (
    <div
      role="dialog"
      aria-label={ariaLabel}
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onMouseDown={(e) => {
        // close only when clicking backdrop (not inside content)
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 mx-4 animate-modalShow"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 text-gray-600 hover:text-black transition"
        >
          <X className="w-6 h-6" />
        </button>

        {children}
      </div>

      <style>{`
        @keyframes modalShow {
          from { opacity: 0; transform: translateY(8px) scale(0.99); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-modalShow {
          animation: modalShow 220ms ease-out;
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, elRef.current);
}
