import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { usePerson } from '../hooks/usePerson';

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { data: details, isLoading, isError, error } = usePerson(id);

  const closeDetails = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('details');
    navigate(`/?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <div
        style={{
          width: '300px',
          borderLeft: '1px solid #ccc',
          paddingLeft: '20px',
        }}
      >
        <button
          onClick={closeDetails}
          style={{
            float: 'right',
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
        <p>Loading details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        style={{
          width: '300px',
          borderLeft: '1px solid #ccc',
          paddingLeft: '20px',
        }}
      >
        <button
          onClick={closeDetails}
          style={{
            float: 'right',
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
        <p className="error">
          Error: {error?.message || 'Failed to load details'}
        </p>
      </div>
    );
  }

  if (!details) {
    return (
      <div
        style={{
          width: '300px',
          borderLeft: '1px solid #ccc',
          paddingLeft: '20px',
        }}
      >
        <button
          onClick={closeDetails}
          style={{
            float: 'right',
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
        <p>No details available</p>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '300px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '20px',
      }}
    >
      <button
        onClick={closeDetails}
        style={{
          float: 'right',
          background: 'none',
          border: 'none',
          fontSize: '20px',
          cursor: 'pointer',
        }}
      >
        ✕
      </button>
      <div>
        <h2>{details.name}</h2>
        <p>
          <strong>Height:</strong> {details.height}cm
        </p>
        <p>
          <strong>Mass:</strong> {details.mass}kg
        </p>
        <p>
          <strong>Hair Color:</strong> {details.hair_color}
        </p>
        <p>
          <strong>Eye Color:</strong> {details.eye_color}
        </p>
        <p>
          <strong>Birth Year:</strong> {details.birth_year}
        </p>
      </div>
    </div>
  );
};

export default DetailsPage;
