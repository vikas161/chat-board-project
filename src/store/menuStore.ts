import create from "zustand";

export type MenuItemKey = "home" | "library" | "history" | "explore";

interface MenuState {
  active: MenuItemKey;
  setActive: (key: MenuItemKey) => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  active: "home",
  setActive: (key) => set({ active: key }),
}));
