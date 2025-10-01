import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ItemList from '../components/ItemList';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/items');
      const data = await response.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (deletedId) => {
    setItems(items.filter(item => item._id !== deletedId));
  };

  return (
    <Layout title="Items List">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Items Management</h1>
        <p className="text-gray-600">Manage your inventory items with full CRUD operations</p>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading items...</p>
        </div>
      ) : (
        <ItemList items={items} onDelete={handleDelete} />
      )}
    </Layout>
  );
}