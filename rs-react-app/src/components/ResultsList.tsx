import { Component } from 'react';
import './ResultsList.css';

class ResultsList extends Component<{ items: Array<{ name: string; description: string }>
}> {
  render() {
    const { items } = this.props;
  
  if (items.length === 0) {
    return <div className="results-list">No data ti display </div>;
  }
    return (
      <div className="results-list">
        {this.props.items.map((item, i) => (
          <div key={i} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <strong>{item.name}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    );
  }
}

export default ResultsList;