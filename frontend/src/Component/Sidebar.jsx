// components/Sidebar.jsx - Left Sidebar Component
import React from 'react';
import { FiEdit, FiSearch, FiMessageSquare, FiUser, FiRefreshCw } from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay for mobile - closes sidebar when clicked */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar Container */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-[#171717] border-r border-gray-700
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        
        {/* Top Section - Logo and New Chat Button */}
        <div className="p-3 border-b border-gray-700">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#2a2a2a] transition-colors">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">C</span>
            </div>
            <span className="font-semibold text-sm">Zeit ChatBot</span>
            <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Middle Section - Icons */}
        <div className="flex items-center gap-2 p-3 border-b border-gray-700">
          <button className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors">
            <FiEdit className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors">
            <FiSearch className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors">
            <FiMessageSquare className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History Section - Scrollable */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="space-y-1">
            {/* Recent Chats */}
            <ChatHistoryItem 
              title="How can I help, monu?" 
              time="Just now"
              active={true}
            />
            <ChatHistoryItem 
              title="React Project Setup" 
              time="2 hours ago"
            />
            <ChatHistoryItem 
              title="CSS Grid Tutorial" 
              time="Yesterday"
            />
            <ChatHistoryItem 
              title="Node.js Authentication" 
              time="3 days ago"
            />
            <ChatHistoryItem 
              title="SQL Query Optimization" 
              time="Last week"
            />
          </div>
        </div>

        {/* Bottom Section - User Profile */}
        <div className="p-3 border-t border-gray-700">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#2a2a2a] transition-colors">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">MK</span>
            </div>
            <span className="text-sm flex-1 text-left">monu</span>
            <FiRefreshCw className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </>
  );
};

// Chat History Item Component
const ChatHistoryItem = ({ title, time, active }) => {
  return (
    <button className={`
      w-full text-left px-3 py-2 rounded-lg transition-colors
      ${active ? 'bg-[#2a2a2a]' : 'hover:bg-[#2a2a2a]'}
    `}>
      <div className="text-sm font-medium truncate">{title}</div>
      <div className="text-xs text-gray-400">{time}</div>
    </button>
  );
};

export default Sidebar;