import { createContext, useContext, useReducer, type ReactNode } from 'react';

import { tiers, type Billing } from '@/data/mock';

/**
 * In-memory prototype state. Nothing is persisted: reloading the app resets
 * to the mock data and shows the welcome screen again.
 */

export type Membership = { tierId: string; billing: Billing; since: string };
export type OwnedPass = { passId: string; boughtAt: string };

type State = {
  membership: Membership | null;
  passes: OwnedPass[];
  booked: string[];
  saved: string[];
};

type Action =
  | { type: 'join'; tierId: string; billing: Billing }
  | { type: 'leave' }
  | { type: 'buyPass'; passId: string }
  | { type: 'toggleBooking'; sessionId: string }
  | { type: 'toggleSaved'; clubId: string };

const initialState: State = { membership: null, passes: [], booked: [], saved: [] };

const today = () => new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' });

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'join':
      return { ...state, membership: { tierId: action.tierId, billing: action.billing, since: today() } };
    case 'leave':
      return { ...state, membership: null };
    case 'buyPass':
      return { ...state, passes: [{ passId: action.passId, boughtAt: today() }, ...state.passes] };
    case 'toggleBooking':
      return {
        ...state,
        booked: state.booked.includes(action.sessionId)
          ? state.booked.filter((id) => id !== action.sessionId)
          : [...state.booked, action.sessionId],
      };
    case 'toggleSaved':
      return {
        ...state,
        saved: state.saved.includes(action.clubId) ? state.saved.filter((id) => id !== action.clubId) : [...state.saved, action.clubId],
      };
  }
}

const StoreContext = createContext<{ state: State; dispatch: (a: Action) => void } | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside AppStoreProvider');
  return ctx;
}

export function useMembershipTier() {
  const { membership } = useStore().state;
  return membership ? tiers.find((t) => t.id === membership.tierId) : undefined;
}
