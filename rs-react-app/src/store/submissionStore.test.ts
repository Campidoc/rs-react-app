import { describe, it, expect, beforeEach } from 'vitest';
import { useSubmissionStore } from './submissionStore';
import type { FormData } from '../schemas/formSchema';

describe('submissionStore', () => {
  beforeEach(() => {
    useSubmissionStore.setState({ submissions: [], lastSubmittedId: null });
  });

  it('adds submission correctly', () => {
    const { addSubmission } = useSubmissionStore.getState();
    
    const mockData: FormData = {
      name: 'John Doe',
      age: 25,
      email: 'john@example.com',
      gender: 'male',
      country: 'USA',
      password: 'pass',
      confirmPassword: 'pass',
      terms: true,
      image: '',
    };

    addSubmission(mockData);
    
    const { submissions } = useSubmissionStore.getState();
    expect(submissions).toHaveLength(1);
    expect(submissions[0].name).toBe('John Doe');
  });

  it('clears lastSubmittedId', () => {
    const { addSubmission, clearLastSubmittedId } = useSubmissionStore.getState();
    
    const mockData: FormData = {
      name: 'Test',
      age: 20,
      email: 'test@test.com',
      gender: 'male',
      country: 'USA',
      password: 'pass',
      confirmPassword: 'pass',
      terms: true,
      image: '',
    };

    addSubmission(mockData);
    expect(useSubmissionStore.getState().lastSubmittedId).not.toBeNull();
    
    clearLastSubmittedId();
    expect(useSubmissionStore.getState().lastSubmittedId).toBeNull();
  });
});