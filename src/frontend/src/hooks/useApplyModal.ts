import { create } from 'zustand';
import type { Currency } from './usePricingCurrency';

interface ModalData {
  plan?: string;
  currency: Currency;
  source: string;
  externalUrl?: string;
}

interface ApplyModalStore {
  isOpen: boolean;
  modalData: ModalData;
  openModal: (data: ModalData) => void;
  closeModal: () => void;
}

export const useApplyModal = create<ApplyModalStore>((set) => ({
  isOpen: false,
  modalData: {
    currency: 'USD',
    source: ''
  },
  openModal: (data) => set({ isOpen: true, modalData: data }),
  closeModal: () => set({ isOpen: false })
}));
