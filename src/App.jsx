import ControlledForm from './components/ControlledForm';
import UncontrolledForm from './components/UncontrolledForm';
import ServerDataDisplay from './components/ServerDataDisplay';
import './index.css';

/**
 * Main App Component
 * 
 * This is the root component that brings together all the demonstration components:
 * - ServerDataDisplay: Shows async data fetching with useEffect
 * - ControlledForm: Demonstrates controlled components with useState
 * - UncontrolledForm: Demonstrates uncontrolled components with useRef
 */
function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>React: Controlled & Uncontrolled Components</h1>
        <p>Demonstration of forms and asynchronous requests in React</p>
      </header>

      <main className="main">
        {/* Component with async server request */}
        <ServerDataDisplay />
        
        {/* Controlled component using useState */}
        <ControlledForm />
        
        {/* Uncontrolled component using useRef */}
        <UncontrolledForm />
      </main>

      <footer className="footer">
        <p>Built with React + Vite</p>
        <p>© 2025 React Forms Project</p>
      </footer>
    </div>
  );
}

export default App;