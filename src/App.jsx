import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  return (
    <div className="min-h-screen bg-[#121212] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-screen-2xl overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
