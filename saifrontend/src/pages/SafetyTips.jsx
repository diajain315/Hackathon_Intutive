import React, { useEffect, useState } from 'react';

function SafetyTips() {
  const [category, setCategory] = useState('');
  const [tipsResp, setTipsResp] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { label: 'All', value: '' },
    { label: 'Before Flood', value: 'Before Flood' },
    { label: 'During Flood', value: 'During Flood' },
    { label: 'After Flood', value: 'After Flood' },
  ];

  const getTipsData = async () => {
    setIsLoading(true);
    
    try {
      const apiEndpoint = import.meta.env.VITE_DJANGO_API_ENDPOINT;
      const searchParam = category ? `?search=${category}` : '';
      const response = await fetch(
        `${apiEndpoint}/api/floodmanagement/tips/${searchParam}`
      );

      if (response.ok) {
        const data = await response.json();
        setTipsResp(data);
      } else {
        alert('Failed to fetch safety tips');
      }
    } catch (error) {
      console.error('Error fetching tips:', error);
      alert('Error loading safety tips');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getTipsData();
  }, []);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  // Trigger fetch when category changes
  useEffect(() => {
    getTipsData();
  }, [category]);

  const InfoCard = ({ item }) => {
    return (
      <div className="mb-6">
        <img
          src={item.image}
          alt={item.tips_category || 'Safety tip'}
          className="w-full h-auto max-h-[300px] object-contain rounded-3xl border border-black shadow-lg"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=Safety+Tip';
          }}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
          Safety Tips
        </h1>

        {/* Category Dropdown */}
        <div className="mb-6">
          <select
            value={category}
            onChange={handleCategoryChange}
            className="w-full p-3 border rounded-lg bg-white text-base"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
          </div>
        )}

        {/* Tips List */}
        {!isLoading && tipsResp && tipsResp.length > 0 ? (
          <div className="space-y-6 mb-24">
            {tipsResp.map((item, index) => (
              <InfoCard key={item.id || index} item={item} />
            ))}
          </div>
        ) : (
          !isLoading && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No safety tips available</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default SafetyTips;
