import { create } from 'zustand';

type UiStoreState = {
  apiError: string | null;
  retryAction: (() => void) | null;
  setApiError: (message: string | null, retryAction?: (() => void) | null) => void;
  clearApiError: () => void;
};

export const useUiStore = create<UiStoreState>((set) => ({
  apiError: null,
  retryAction: null,
  setApiError: (message, retryAction = null) => {
    set({ apiError: message, retryAction });
  },
  clearApiError: () => {
    set({ apiError: null, retryAction: null });
  },
}));

export const selectApiError = (state: UiStoreState): string | null =>
  state.apiError;
export const selectRetryAction = (
  state: UiStoreState
): (() => void) | null => state.retryAction;
