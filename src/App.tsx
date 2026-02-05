import { ExampleForm } from './components/ExampleForm';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            React + TypeScript + TailwindCSS
          </h1>
          <p className="text-gray-600">
            Clean Code Example with Validation & Loading States
          </p>
        </header>

        <ExampleForm />
      </div>
    </div>
  );
}

export default App;
