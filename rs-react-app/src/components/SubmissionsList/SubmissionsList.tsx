import { useEffect } from 'react';
import { useSubmissionStore } from '../../store/submissionStore';
import './SubmissionsList.css';

export const SubmissionsList = () => {
  const { submissions, lastSubmittedId, clearLastSubmittedId } = useSubmissionStore();

  useEffect(() => {
    if (lastSubmittedId) {
      const timer = setTimeout(() => {
        clearLastSubmittedId();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [lastSubmittedId, clearLastSubmittedId]);

  if (submissions.length === 0) {
    return (
      <div className="submissions-empty">
        <p>No form submissions yet.</p>
        <p>Click <b>Open Form</b> to add one!</p>
      </div>
    );
  }

  return (
    <div className="submissions-list">
      <h2>Form Submissions History</h2>
      <div className="submissions-grid">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className={`submission-card ${lastSubmittedId === submission.id ? 'highlight' : ''}`}
          >
            {submission.image && (
              <img src={submission.image} alt={submission.name} className="submission-avatar" />
            )}
            <div className="submission-info">
              <h3>{submission.name}</h3>
              <p>Age: {submission.age}</p>
              <p>Email: {submission.email}</p>
              <p>Gender: {submission.gender}</p>
              <p>Country: {submission.country}</p>
              <p className="submission-date">
                Submitted: {new Date(submission.submittedAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};