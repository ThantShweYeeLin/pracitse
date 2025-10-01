import Link from 'next/link';

export default function ItemList({ items, onDelete }) {
  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        const response = await fetch(`/api/items/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          onDelete(id);
        } else {
          alert('Error deleting item');
        }
      } catch (error) {
        alert('Error deleting item');
      }
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No items found. Create your first item!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item._id} className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
          <p className="text-gray-600 mb-2">{item.description}</p>
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold text-blue-600">${item.price}</span>
            <span className={`px-2 py-1 rounded-full text-xs ${
              item.inStock 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {item.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">{item.category}</span>
            <div className="space-x-2">
              <Link 
                href={`/edit/${item._id}`}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(item._id)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}