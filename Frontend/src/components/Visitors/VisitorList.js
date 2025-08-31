import { useEffect, useState } from 'react';
import VisitorService from '../../services/visitor.service';
import VisitorItem from './VisitorItem';

export default function VisitorList() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = () => {
    setLoading(true);
    VisitorService.getAllVisitors()
      .then(response => {
        setVisitors(response.data);
        setLoading(false);
      })
      .catch(error => {
        setMessage(error.response?.data?.message || 'Failed to fetch visitors');
        setLoading(false);
      });
  };

  const handleMarkExit = (visitorId) => {
    VisitorService.markExit(visitorId)
      .then(() => {
        fetchVisitors();
      })
      .catch(error => {
        setMessage(error.response?.data?.message || 'Failed to mark exit');
      });
  };

  if (loading) {
    return <div className="text-center py-4">Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Visitor Records</h2>
      {message && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {message}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Contact
              </th>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Reason
              </th>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Entry Time
              </th>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Exit Time
              </th>
              <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {visitors.length > 0 ? (
              visitors.map(visitor => (
                <VisitorItem 
                  key={visitor.id} 
                  visitor={visitor} 
                  onMarkExit={handleMarkExit} 
                />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-4 text-center text-gray-500">
                  No visitors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}