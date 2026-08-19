import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function AnnouncementsView() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Event',
    author: 'HR Operations Team',
    pinned: false,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await apiService.getAnnouncements();
    setAnnouncements(data || []);
    setLoading(false);
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    await apiService.createAnnouncement(formData);
    setIsModalOpen(false);
    setFormData({
      title: '',
      content: '',
      category: 'Event',
      author: 'HR Operations Team',
      pinned: false,
    });
    loadData();
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Company Announcements Feed</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Post broadcast notices, policy updates, and organization events</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
          >
            <i className="fas fa-bullhorn text-xs"></i>
            <span>Post Announcement</span>
          </button>
        </div>

        {/* Feed List */}
        <div className="space-y-4">
          {announcements.map((ann) => (
            <div key={ann.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3 relative overflow-hidden">
              {ann.pinned && (
                <div className="absolute top-0 right-0 bg-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-bl-lg shadow-xs">
                  <i className="fas fa-thumbtack mr-1"></i> PINNED NOTICE
                </div>
              )}

              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  ann.category === 'Urgent' ? 'bg-red-100 text-red-700' : ann.category === 'Policy' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {ann.category}
                </span>
                <span className="text-[10px] text-gray-400 font-mono">{ann.created_at}</span>
              </div>

              <h2 className="text-base font-bold text-gray-900 dark:text-white">{ann.title}</h2>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{ann.content}</p>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-xs text-gray-400">
                <span>Published by: <strong className="text-gray-700 dark:text-gray-200">{ann.author}</strong></span>
                <span className="hover:text-gray-600 cursor-pointer"><i className="fas fa-share-alt mr-1"></i> Share</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Broadcast New Announcement</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q3 All-Hands Meeting & Strategy"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Event">Event</option>
                    <option value="Policy">Policy</option>
                    <option value="Urgent">Urgent</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Author Name</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Announcement Content</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Write message content here..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                ></textarea>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="pinned"
                  checked={formData.pinned}
                  onChange={(e) => setFormData({ ...formData, pinned: e.target.checked })}
                  className="rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                />
                <label htmlFor="pinned" className="text-gray-700 dark:text-gray-300 font-semibold">Pin this notice to top of feed</label>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 font-semibold rounded"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
