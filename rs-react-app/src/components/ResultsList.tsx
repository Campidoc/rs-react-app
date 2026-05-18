import './ResultsList.css';

interface ResultsListProps {
  items: Array<{ name: string; description: string }>
}

const ResultsList = ({ items }: ResultsListProps) => {
  if (items.length === 0) {
    return <div className="results-list">No data to display </div>;
  }

    return (
      <div className="results-list">
        {items.map((item, i) => (
          <div key={i} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <strong>{item.name}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    );
  };

export default ResultsList;