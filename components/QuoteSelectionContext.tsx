"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

interface QuoteSelectionContextValue {
  selectedServiceId: string;
  setSelectedServiceId: (serviceId: string) => void;
  selectServiceAndScroll: (serviceId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const QuoteSelectionContext = createContext<QuoteSelectionContextValue | null>(
  null
);

export function QuoteSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  function selectServiceAndScroll(serviceId: string) {
    setSelectedServiceId(serviceId);
    const formElement = document.getElementById("quote-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }

  return (
    <QuoteSelectionContext.Provider
      value={{
        selectedServiceId,
        setSelectedServiceId,
        selectServiceAndScroll,
        nameInputRef,
      }}
    >
      {children}
    </QuoteSelectionContext.Provider>
  );
}

export function useQuoteSelection() {
  const ctx = useContext(QuoteSelectionContext);
  if (!ctx) {
    throw new Error(
      "useQuoteSelection must be used within a QuoteSelectionProvider"
    );
  }
  return ctx;
}
