// App.jsx - Main Application Component
import React, { useState } from 'react';
import './App.css';
import Sidebar from './Component/Sidebar';
import ChatArea from './Component/Pages/ChatArea';

function App() {
  // State to manage sidebar visibility on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Function to toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-[#212121] text-white overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <ChatArea toggleSidebar={toggleSidebar} />
    </div>
  );
}

export default App;