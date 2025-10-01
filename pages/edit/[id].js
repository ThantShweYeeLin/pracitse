import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import ItemForm from '../../components/ItemForm';

export default function EditItem() {
  const router = useRouter();
  const { id } = router.query;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchItem();
    }
  }, [id]);

  const fetchItem = async () => {
    try {
      const response = await fetch(`/api/items/${id}`);
      const data = await response.json();
      if (data.success) {
        setItem(data.data);
      } else {
        router.push('/');
      }
    } catch (error) {
      console.error('Error fetching item:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Edit Item">
        <div className="text-center py-8">
          <p className="text-gray-500">Loading item...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Edit Item">
      <ItemForm initialData={item} isEdit={true} />
    </Layout>
  );
}