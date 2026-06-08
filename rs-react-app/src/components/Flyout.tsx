import { useSelectedItemsStore } from '../store/selectedItemsStore';

interface FlyoutProps {
  items: Array<{ id: number; name: string; description: string }>;
}

const Flyout = ({ items }: FlyoutProps) => {
  const { selectedIds, clearAll } = useSelectedItemsStore();
  const selectedCount = selectedIds.length;

  if (selectedCount === 0) return null;

  const handleDownload = () => {
    const selectedItems = items.filter((_, index) => selectedIds.includes(index + 1));
    
    const headers = ['Name', 'Description'];
    const rows = selectedItems.map(item => [item.name, item.description]);
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedCount}_items.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      backgroundColor: '#333',
      color: 'white',
      padding: '10px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '20px',
      marginTop: '20px',
      borderRadius: '8px',
    }}>
      <span>Selected: {selectedCount} items</span>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={clearAll} style={{ padding: '5px 10px', cursor: 'pointer' }}>
          Unselect all
        </button>
        <button onClick={handleDownload} style={{ padding: '5px 10px', cursor: 'pointer' }}>
          Download CSV
        </button>
      </div>
    </div>
  );
};

export default Flyout;