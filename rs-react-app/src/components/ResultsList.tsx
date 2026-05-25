import './ResultsList.css';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSelectedItemsStore } from '../store/selectedItemsStore';

interface ResultsListProps {
  items: Array<{ id: number; name: string; description: string }>
}

const ResultsList = ({ items }: ResultsListProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedIds, toggleItem } = useSelectedItemsStore();

  const handleItemClick = (id: number, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.item-checkbox')) return;

    const newParams = new URLSearchParams(searchParams);
    newParams.set('details', id.toString());
    navigate(`/details/${id}?${newParams.toString()}`);
  };

  const handleCheckboxChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    toggleItem(id);
  };
  
  if (items.length === 0) {
    return <div className="results-list">No data to display </div>;
  }

    return (
    <div className="results-list">
      {items.map((item) => {
        const isSelected = selectedIds.includes(item.id);
        
        return (
          <div 
            key={item.id} 
            className={`result-item ${isSelected ? 'selected' : ''}`}
            onClick={(e) => handleItemClick(item.id, e)}
            style={{ cursor: 'pointer', border: '1px solid #ccc', margin: '10px', padding: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <input
              type="checkbox"
              className="item-checkbox"
              checked={isSelected}
              onChange={(e) => handleCheckboxChange(item.id, e)}
              onClick={(e) => e.stopPropagation()}
            />
            <div style={{ flex: 1 }}>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ResultsList;