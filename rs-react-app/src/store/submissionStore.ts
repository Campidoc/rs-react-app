import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FormData } from '../schemas/formSchema';

export interface Submission extends FormData {
  id: string;
  submittedAt: number;
}

interface SubmissionStore {
  submissions: Submission[];
  lastSubmittedId: string | null;
  addSubmission: (data: FormData) => void;
  clearLastSubmittedId: () => void;
}

export const useSubmissionStore = create<SubmissionStore>()(
  persist(
    (set) => ({
      submissions: [],
      lastSubmittedId: null,
      
      addSubmission: (data) => {
        const newSubmission: Submission = {
          ...data,
          id: crypto.randomUUID(),
          submittedAt: Date.now(),
        };
        set((state) => ({
          submissions: [newSubmission, ...state.submissions],
          lastSubmittedId: newSubmission.id,
        }));
      },
      
      clearLastSubmittedId: () => {
        set({ lastSubmittedId: null });
      },
    }),
    {
      name: 'form-submissions',
    }
  )
);
