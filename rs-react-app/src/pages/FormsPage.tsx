import { useState } from 'react';
import { Modal } from '../components/Modal/Modal';
import { UncontrolledForm } from '../components/Forms/UncontrolledForm';
import { SubmissionsList } from '../components/SubmissionsList/SubmissionsList';

const FormsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleFormSuccess = () => setIsModalOpen(false);

  return (
    <div className="forms-page">
      <div className="forms-header">
        <h1>Form Demo</h1>
        <button className="open-form-button" onClick={handleOpenModal}>
          Open Form
        </button>
      </div>

      <SubmissionsList />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Fill out the form">
        <UncontrolledForm onSuccess={handleFormSuccess} />
      </Modal>
    </div>
  );
};

export default FormsPage;