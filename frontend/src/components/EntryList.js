import React, { useState, useEffect } from 'react';
import { journalAPI } from '../utils/api';
import JournalEntryModal from './JournalEntryModal';

const EntryList = ({ onEntryCreated }) => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterMood, setFilterMood] = useState('all');

  useEffect(() => {
    fetchEntries();
  }, [filterMood]);

  const fetchEntries = async () => {
    try {
      const params = filterMood !== 'all' ? { mood: filterMood } : {};
      const data = await journalAPI.getEntries(params);
      setEntries(data.entries);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await journalAPI.deleteEntry(id);
        fetchEntries();
        if (onEntryCreated) onEntryCreated();
      } catch (error) {
        alert('Error deleting entry');
      }
    }
  };

  const handleEdit = (entry) => {
    setSelectedEntry(entry);
    setShowModal(true);
  };

  const getMoodColor = (mood) => {
    const colors = {
      Positive: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      Negative: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[mood] || colors.Neutral;
  };

  const getSentimentColor = (score) => {
    if (score > 5) return 'text-green-600';
    if (score > -5) return 'text-gray-600';
    return 'text-red-600';
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-600 dark:text-gray-400">Loading entries...</div>;
  }

  return (
    <div>
      {/* Filter */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setFilterMood('all')}
          className={`px-4 py-2 rounded-lg ${filterMood === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
        >
          All
        </button>
        <button
          onClick={() => setFilterMood('Positive')}
          className={`px-4 py-2 rounded-lg ${filterMood === 'Positive' ? 'bg-green-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
        >
          Positive
        </button>
        <button
          onClick={() => setFilterMood('Neutral')}
          className={`px-4 py-2 rounded-lg ${filterMood === 'Neutral' ? 'bg-gray-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
        >
          Neutral
        </button>
        <button
          onClick={() => setFilterMood('Negative')}
          className={`px-4 py-2 rounded-lg ${filterMood === 'Negative' ? 'bg-red-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
        >
          Negative
        </button>
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-lg">No entries found</p>
          <p className="text-sm mt-2">Start by creating your first journal entry!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map(entry => (
            <div
              key={entry._id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition duration-200"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  {entry.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getMoodColor(entry.mood)}`}>
                  {entry.mood}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {entry.content}
              </p>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                  <span className={`font-semibold ${getSentimentColor(entry.sentimentScore)}`}>
                    Sentiment: {entry.sentimentScore > 0 ? '+' : ''}{entry.sentimentScore}
                  </span>
                  {entry.tags && entry.tags.length > 0 && (
                    <div className="flex gap-1">
                      {entry.tags.map((tag, idx) => (
                        <span key={idx} className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(entry)}
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(entry._id)}
                    className="text-red-600 dark:text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {entry.emotionalSummary && (
                <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900 rounded text-sm text-gray-700 dark:text-gray-300">
                  💭 {entry.emotionalSummary}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <JournalEntryModal
          entry={selectedEntry}
          onClose={() => {
            setShowModal(false);
            setSelectedEntry(null);
          }}
          onSuccess={() => {
            setShowModal(false);
            setSelectedEntry(null);
            fetchEntries();
            if (onEntryCreated) onEntryCreated();
          }}
        />
      )}
    </div>
  );
};

export default EntryList;

