import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import ItemManager from './components/ItemManager';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-content">
          <div className="nav-brand">
            <h1>🤖 Smart Cody AI</h1>
          </div>
          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              💬 AI 어시스턴트
            </button>
            <button
              className={`nav-tab ${activeTab === 'items' ? 'active' : ''}`}
              onClick={() => setActiveTab('items')}
            >
              📋 항목 관리
            </button>
          </div>
        </div>
      </nav>

      <main className="app-content">
        {activeTab === 'chat' ? <ChatInterface /> : <ItemManager />}
      </main>

      <style jsx>{`
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .app-nav {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          box-shadow: var(--shadow);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand h1 {
          font-size: 24px;
          color: white;
          margin: 0;
        }

        .nav-tabs {
          display: flex;
          gap: 8px;
        }

        .nav-tab {
          padding: 10px 20px;
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s ease;
          border: 2px solid transparent;
        }

        .nav-tab:hover {
          background-color: rgba(255, 255, 255, 0.2);
        }

        .nav-tab.active {
          background-color: white;
          color: var(--primary-color);
          border-color: white;
        }

        .app-content {
          flex: 1;
          background-color: var(--bg-secondary);
        }

        @media (max-width: 768px) {
          .nav-content {
            flex-direction: column;
            gap: 16px;
          }

          .nav-tabs {
            width: 100%;
          }

          .nav-tab {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
