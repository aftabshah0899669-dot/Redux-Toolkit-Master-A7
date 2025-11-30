import React from 'react';
import { Counter } from './components/Counter';
import { BookOpen, Layers, Zap } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <header className="mb-12 text-center max-w-2xl">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-6 shadow-sm">
          <Layers className="w-8 h-8 text-indigo-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
          Redux Toolkit <span className="text-indigo-600">Counter</span>
        </h1>
        <p className="text-lg text-slate-600">
          A modern implementation demonstrating <code className="bg-slate-200 px-2 py-1 rounded text-sm font-mono text-slate-700">configureStore</code>, 
          slices, actions, and strictly typed hooks.
        </p>
      </header>

      <main className="w-full max-w-md">
        <Counter />
      </main>

      <footer className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 text-center text-sm text-slate-500 max-w-4xl">
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <BookOpen className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="font-medium text-slate-700">Type Safe</span>
          <span>Fully typed RootState & AppDispatch</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Zap className="w-5 h-5 text-amber-500" />
          </div>
          <span className="font-medium text-slate-700">Performant</span>
          <span>Optimized selectors & state updates</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Layers className="w-5 h-5 text-blue-500" />
          </div>
          <span className="font-medium text-slate-700">Scalable</span>
          <span>Modular slice architecture</span>
        </div>
      </footer>
    </div>
  );
};

export default App;