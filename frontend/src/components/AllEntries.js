import React, { useState } from 'react';
import EntryList from './EntryList';
import JournalEntryModal from './JournalEntryModal';

const AllEntries = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              All Journal Entries
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              View and manage all your journal entries
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
          >
            + New Entry
          </button>
        </div>

        {/* Entries List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <EntryList onEntryCreated={() => setShowModal(false)} />
        </div>
      </div>

      {showModal && (
        <JournalEntryModal
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            window.location.reload(); // Refresh to show new entry
          }}
        />
      )}
    </div>
  );
};

export default AllEntries;

