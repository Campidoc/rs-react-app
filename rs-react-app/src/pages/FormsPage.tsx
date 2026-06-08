import { useState } from 'react';
import { Modal } from '../components/Modal/Modal';
import { UncontrolledForm } from '../components/Forms/UncontrolledForm';
import { RHFZodForm } from '../components/Forms/RHFZodForm';
import { SubmissionsList } from '../components/SubmissionsList/SubmissionsList';

type FormType = 'uncontrolled' | 'rhf';

const FormsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formType, setFormType] = useState<FormType>('uncontrolled');

  const handleOpenModal = (type: FormType) => {
    setFormType(type);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => setIsModalOpen(false);
  const handleFormSuccess = () => setIsModalOpen(false);

  return (
    <div className="forms-page">
      <div className="forms-header">
        <h1>Form Demo</h1>
        <div className="button-group">
        <button className="open-form-button" onClick={() => handleOpenModal('uncontrolled')}>
          Open Uncontrolled Form
        </button>
        <button className="open-form-button rhf" onClick={() => handleOpenModal('rhf')}>
            Open RHF + Zod Form
          </button>
        </div>
      </div>

      <SubmissionsList />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Fill out the form">
        {formType === 'uncontrolled' ? (
          <UncontrolledForm onSuccess={handleFormSuccess} />
        ) : (
          <RHFZodForm onSuccess={handleFormSuccess} />
        )}
      </Modal>
    </div>
  );
};

export default FormsPage;