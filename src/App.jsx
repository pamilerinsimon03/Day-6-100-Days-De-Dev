import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  return (
    <div className="App">
      <Header />
      <div className="layout">
        <Sidebar />
        <Dashboard />
      </div>
      
    </div>
  );
}

export default App
