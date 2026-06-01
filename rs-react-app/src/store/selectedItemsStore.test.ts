import { describe, it, expect, beforeEach } from 'vitest';
import { useSelectedItemsStore } from './selectedItemsStore';

describe('selectedItemsStore', () => {
  beforeEach(() => {
    useSelectedItemsStore.setState({ selectedIds: [] });
  });

  it('adds item correctly', () => {
    const { addItem } = useSelectedItemsStore.getState();
    addItem(5);
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([5]);
    
    addItem(10);
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([5, 10]);
  });

  it('removes item correctly', () => {
    const { addItem, removeItem } = useSelectedItemsStore.getState();
    addItem(5);
    addItem(10);
    removeItem(5);
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([10]);
  });

  it('toggles item correctly', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(5);
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([5]);
    
    toggleItem(5);
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([]);
  });

  it('clears all items correctly', () => {
    const { addItem, clearAll } = useSelectedItemsStore.getState();
    addItem(1);
    addItem(2);
    addItem(3);
    clearAll();
    expect(useSelectedItemsStore.getState().selectedIds).toEqual([]);
  });
});