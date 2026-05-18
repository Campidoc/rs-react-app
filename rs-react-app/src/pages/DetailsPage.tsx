import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

interface Details {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  eye_color: string;
  birth_year: string;
}

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [details, setDetails] = useState<Details | null>(null);
  const [loading, setLoading] = useState(false);

  useState(() => {
    if (!id) return;
    
    setLoading(true);
    fetch(`https://swapi.py4e.com/api/people/${id}/`)
      .then(res => res.json())
      .then(data => {
        setDetails(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
  });
  });

  const closeDetails = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('details');
    navigate(`/?${params.toString()}`);
  };

  return (
    <div style={{ width: '300px', borderLeft: '1px solid #ccc', paddingLeft: '20px' }}>
      <button onClick={closeDetails} style={{ float: 'right', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
        ✕
      </button>
      {loading && <p>Loading details...</p>}
      {details && !loading && (
        <div>
          <h2>{details.name}</h2>
          <p><strong>Height:</strong> {details.height}cm</p>
          <p><strong>Mass:</strong> {details.mass}kg</p>
          <p><strong>Hair Color:</strong> {details.hair_color}</p>
          <p><strong>Eye Color:</strong> {details.eye_color}</p>
          <p><strong>Birth Year:</strong> {details.birth_year}</p>
        </div>
      )}
    </div>
  );
};

export default DetailsPage;