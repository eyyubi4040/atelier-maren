import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface SelectionItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  swatchName: string;
  image: string;
  price: number;
  dimensions: string;
  qty: number;
}

export interface BespokePrefill {
  productName?: string;
  material?: string;
  dimensions?: string;
}

export interface ARStudioTarget {
  productId: string;
  swatchIndex?: number;
}

interface AtelierContextValue {
  selections: SelectionItem[];
  addSelection: (item: Omit<SelectionItem, "qty" | "key">) => void;
  removeSelection: (key: string) => void;
  updateQty: (key: string, delta: number) => void;
  clearSelections: () => void;
  isSelectionOpen: boolean;
  setSelectionOpen: (open: boolean) => void;
  isAppointmentOpen: boolean;
  setAppointmentOpen: (open: boolean) => void;
  bespokePrefill: BespokePrefill | null;
  openBespokeDrawer: (prefill?: BespokePrefill) => void;
  closeBespokeDrawer: () => void;
  isBespokeOpen: boolean;
  arTarget: ARStudioTarget | null;
  openARStudio: (productId?: string, swatchIndex?: number) => void;
  closeARStudio: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

const STORAGE_KEY = "atelier-maren-selections-v1";

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const [selections, setSelections] = useState<SelectionItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SelectionItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isSelectionOpen, setSelectionOpen] = useState(false);
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [isBespokeOpen, setBespokeOpen] = useState(false);
  const [bespokePrefill, setBespokePrefill] = useState<BespokePrefill | null>(null);
  const [arTarget, setArTarget] = useState<ARStudioTarget | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
    } catch {
      // Ignore storage quota errors
    }
  }, [selections]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const addSelection = useCallback(
    (item: Omit<SelectionItem, "qty" | "key">) => {
      const key = `${item.productId}::${item.swatchName}`;
      setSelections((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...item, key, qty: 1 }];
      });
      showToast(`${item.name} (${item.swatchName}) seçkinize eklendi.`);
    },
    [showToast]
  );

  const removeSelection = useCallback((key: string) => {
    setSelections((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQty = useCallback((key: string, delta: number) => {
    setSelections((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const clearSelections = useCallback(() => setSelections([]), []);

  const openBespokeDrawer = useCallback((prefill?: BespokePrefill) => {
    setBespokePrefill(prefill ?? null);
    setBespokeOpen(true);
  }, []);

  const closeBespokeDrawer = useCallback(() => {
    setBespokeOpen(false);
  }, []);

  const openARStudio = useCallback((productId = "sora-sofa", swatchIndex = 0) => {
    setArTarget({ productId, swatchIndex });
  }, []);

  const closeARStudio = useCallback(() => {
    setArTarget(null);
  }, []);

  return (
    <AtelierContext.Provider
      value={{
        selections,
        addSelection,
        removeSelection,
        updateQty,
        clearSelections,
        isSelectionOpen,
        setSelectionOpen,
        isAppointmentOpen,
        setAppointmentOpen,
        bespokePrefill,
        openBespokeDrawer,
        closeBespokeDrawer,
        isBespokeOpen,
        arTarget,
        openARStudio,
        closeARStudio,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) throw new Error("useAtelier must be used inside AtelierProvider");
  return ctx;
}
