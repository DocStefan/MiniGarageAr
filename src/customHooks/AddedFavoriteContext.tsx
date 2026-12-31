import { createContext, useContext, useState } from "react";
import AddedFavorite from "../components/AddedFavorite";

interface FavoriteToastData {
  carName: string;
  carPic: string;
  addTrueRemoveFalse: boolean;
  FavTrueCartFalse: boolean
}

interface ToastContextType {
  showFavoriteToast: (data: FavoriteToastData) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {

  const [toast, setToast] = useState<FavoriteToastData | null>(null);

  function showFavoriteToast(data: FavoriteToastData) {
    setToast(data);
  }

  return (
    <ToastContext.Provider value={{ showFavoriteToast }}>

      {children}

      {toast && (
        <AddedFavorite
          key={crypto.randomUUID()}
          {...toast}
        />
      )}

    </ToastContext.Provider>
  );
}

export function useToast() {

  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast debe utilizarse dentro de ToastProvider");
  }

  return context;
}