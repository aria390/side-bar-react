import { create } from "zustand";

type Slider = {
  open: boolean;
  Toggle: () => void;
  close: () => void;
};

export const useSlider = create<Slider>()((set) => ({
  open: false,
  Toggle: () => set((previous) => ({ open: !previous.open })),
  close: () => set(() => ({ open: false })),
}));
