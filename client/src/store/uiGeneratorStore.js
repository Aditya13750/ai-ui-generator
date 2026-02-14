import { create } from 'zustand';

export const useUIGeneratorStore = create((set, get) => ({
  userIntent: '',
  currentCode: '',
  currentPlan: null,
  currentExplanation: '',
  history: [],
  isLoading: false,
  error: null,
  lastGenerationId: null,
  apiBaseUrl: process.env.REACT_APP_API_URL || 'http://localhost:5000',

  setUserIntent: (intent) => set({ userIntent: intent }),

  setCurrentCode: (code) => set({ currentCode: code }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),

  generateUI: async (intent) => {
    set({ isLoading: true, error: null });

    try {
      const response = await fetch(`${get().apiBaseUrl}/api/agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userIntent: intent || get().userIntent,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate UI');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'UI generation failed');
      }

      set({
        currentCode: data.data.code,
        currentPlan: data.data.plan,
        currentExplanation: data.data.explanation,
        lastGenerationId: data.data.id,
        userIntent: intent || get().userIntent,
      });

      return data.data;
    } catch (err) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  modifyUI: async (modification) => {
    set({ isLoading: true, error: null });

    try {
      const response = await fetch(`${get().apiBaseUrl}/api/agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userIntent: modification,
          previousPlan: get().currentPlan,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to modify UI');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'UI modification failed');
      }

      set({
        currentCode: data.data.code,
        currentPlan: data.data.plan,
        currentExplanation: data.data.explanation,
        lastGenerationId: data.data.id,
      });

      return data.data;
    } catch (err) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Fetch history for rollback
   */
  fetchHistory: async () => {
    try {
      const response = await fetch(`${get().apiBaseUrl}/api/history`);

      if (!response.ok) {
        throw new Error('Failed to fetch history');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch history');
      }

      set({ history: data.data });
      return data.data;
    } catch (err) {
      set({ error: err.message });
      return [];
    }
  },

  /**
   * Rollback to a specific version
   */
  rollback: async (historyId) => {
    try {
      const response = await fetch(`${get().apiBaseUrl}/api/history/${historyId}`);

      if (!response.ok) {
        throw new Error('Failed to rollback');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to rollback');
      }

      set({
        currentCode: data.data.code,
        currentPlan: data.data.plan,
        currentExplanation: data.data.explanation,
        lastGenerationId: data.data._id,
      });

      return data.data;
    } catch (err) {
      set({ error: err.message });
      throw err;
    }
  },

  /**
   * Validate code (client-side)
   */
  validateCode: async (code) => {
    try {
      if (!code || typeof code !== 'string') {
        return { valid: false, errors: ['Code must be a non-empty string'] };
      }

      if (!code.includes('<') || !code.includes('>')) {
        return { valid: false, errors: ['Code does not appear to be valid JSX'] };
      }

      return { valid: true, errors: [] };
    } catch (err) {
      set({ error: err.message });
      return { valid: false, errors: [err.message] };
    }
  },

  reset: () =>
    set({
      userIntent: '',
      currentCode: '',
      currentPlan: null,
      currentExplanation: '',
      history: [],
      isLoading: false,
      error: null,
      lastGenerationId: null,
    }),
}));
