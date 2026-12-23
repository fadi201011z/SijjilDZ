import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { ComplaintFlowState, ComplaintFormData } from '../types/complaint';

type ComplaintFlowContextValue = {
  state: ComplaintFlowState;
  setQrCode: (value: string) => void;
  clearQrCode: () => void;
  updateForm: (patch: Partial<ComplaintFormData>) => void;
  resetFlow: () => void;
  setSubmitting: () => void;
  setSubmitSuccess: (referenceId: string) => void;
  setSubmitError: () => void;
};

const initialForm: ComplaintFormData = {
  fullName: '',
  phone: '',
  email: '',
  details: '',
};

const initialState: ComplaintFlowState = {
  qrCodeValue: null,
  form: initialForm,
  status: 'idle',
  referenceId: null,
};

const ComplaintFlowContext = createContext<ComplaintFlowContextValue | null>(null);

export function ComplaintFlowProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ComplaintFlowState>(initialState);

  const value = useMemo<ComplaintFlowContextValue>(
    () => ({
      state,
      setQrCode: (value) => setState((s) => ({ ...s, qrCodeValue: value })),
      clearQrCode: () => setState((s) => ({ ...s, qrCodeValue: null })),
      updateForm: (patch) =>
        setState((s) => ({ ...s, form: { ...s.form, ...patch }, status: s.status === 'error' ? 'idle' : s.status })),
      resetFlow: () => setState(initialState),
      setSubmitting: () => setState((s) => ({ ...s, status: 'submitting' })),
      setSubmitSuccess: (referenceId) => setState((s) => ({ ...s, status: 'success', referenceId })),
      setSubmitError: () => setState((s) => ({ ...s, status: 'error' })),
    }),
    [state],
  );

  return <ComplaintFlowContext.Provider value={value}>{children}</ComplaintFlowContext.Provider>;
}

export function useComplaintFlow() {
  const ctx = useContext(ComplaintFlowContext);
  if (!ctx) throw new Error('useComplaintFlow must be used within ComplaintFlowProvider');
  return ctx;
}
