import { useState } from 'react';
import VisitorService from '../../services/visitor.service';

export default function AddVisitors({ onVisitorAdded }) {
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [reasonForVisit, setReasonForVisit] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setMessage('');
    
    VisitorService.addVisitor(name, contactNumber, reasonForVisit)
      .then(() => {
        setMessage('Visitor added successfully!');
        setName('');
        setContactNumber('');
        setReasonForVisit('');
        if (onVisitorAdded) {
          onVisitorAdded();
        }
      })
      .catch(error => {
        setMessage(error.response?.data?.message || 'An error occurred');
      });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Add New Visitor</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="contact">
            Contact Number
          </label>
          <input
            id="contact"
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reason">
            Reason for Visit
          </label>
          <textarea
            id="reason"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={reasonForVisit}
            onChange={(e) => setReasonForVisit(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Add Visitor
        </button>
        {message && (
          <div className={`mt-4 p-2 rounded ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}

