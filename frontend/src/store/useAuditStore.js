import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuditStore = create(
  persist(
    (set) => ({
      tools: [],
      useCase: '',
      addTool: (tool) => set((state) => ({ tools: [...state.tools, { ...tool, id: Date.now().toString() }] })),
      updateTool: (id, updatedTool) => set((state) => ({
        tools: state.tools.map((t) => (t.id === id ? { ...t, ...updatedTool } : t)),
      })),
      removeTool: (id) => set((state) => ({
        tools: state.tools.filter((t) => t.id !== id),
      })),
      setUseCase: (useCase) => set({ useCase }),
      clearAudit: () => set({ tools: [], useCase: '' }),
    }),
    {
      name: 'audit-storage',
    }
  )
);

export default useAuditStore;
