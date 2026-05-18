import './ResultsList.css';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface ResultsListProps {
  items: Array<{ name: string; description: string }>
}

const ResultsList = ({ items }: ResultsListProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleItemClick = (id: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('details', id.toString());
    navigate(`/details/${id}?${newParams.toString()}`);
  };
  
  if (items.length === 0) {
    return <div className="results-list">No data to display </div>;
  }

    return (
      <div className="results-list">
        {items.map((item, i) => (
          <div key={i} onClick={() => handleItemClick(i + 1)} style={{ cursor: 'pointer', border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <strong>{item.name}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    );
  };

export default ResultsList;