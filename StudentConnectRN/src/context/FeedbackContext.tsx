import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

interface FeedbackContextType {
  confirmation: string;
  setConfirmation: (message: string) => void;
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(
  undefined
);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [confirmation, setConfirmation] = useState("");

  return (
    <FeedbackContext.Provider
      value={{ confirmation, setConfirmation }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);

  if (!context) {
    throw new Error("useFeedback must be used inside FeedbackProvider");
  }

  return context;
}