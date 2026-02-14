import { create } from "zustand";

const useStore = create((set) => ({
  plan: null,
  code: "",
  explanation: "",
  versions: [],

  setData: (data) =>
    set((state) => ({
      plan: data.plan,
      code: data.code,
      explanation: data.explanation,
      versions: [...state.versions, data],
    })),

  rollback: (index) =>
    set((state) => {
      const v = state.versions[index];
      return {
        plan: v.plan,
        code: v.code,
        explanation: v.explanation,
      };
    }),
}));

export default useStore;
