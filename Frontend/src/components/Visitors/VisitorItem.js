export default function VisitorItem({ visitor, onMarkExit }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not exited';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <tr className="hover:bg-gray-50">
      <td className="py-2 px-4 border-b border-gray-200">
        {visitor.name}
      </td>
      <td className="py-2 px-4 border-b border-gray-200">
        {visitor.contactNumber}
      </td>
      <td className="py-2 px-4 border-b border-gray-200">
        {visitor.reasonForVisit}
      </td>
      <td className="py-2 px-4 border-b border-gray-200">
        {formatDate(visitor.entryTime)}
      </td>
      <td className="py-2 px-4 border-b border-gray-200">
        {formatDate(visitor.exitTime)}
      </td>
      <td className="py-2 px-4 border-b border-gray-200">
        {!visitor.exitTime && (
          <button
            onClick={() => onMarkExit(visitor.id)}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded text-xs"
          >
            Mark Exit
          </button>
        )}
      </td>
    </tr>
  );
}