import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from '../store/counterSlice';
import { Plus, Minus, RotateCcw, Hash } from 'lucide-react';

export const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  const [incrementAmount, setIncrementAmount] = useState('2');

  const incrementValue = Number(incrementAmount) || 0;

  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(incrementValue));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-8 pb-10">
        <div className="text-center mb-8">
            <span className="block text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Current Count</span>
            <div className={`text-7xl font-bold transition-all duration-300 ${
                count > 0 ? 'text-indigo-600' : count < 0 ? 'text-rose-500' : 'text-slate-800'
            }`}>
              {count}
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            aria-label="Decrement value"
            onClick={() => dispatch(decrement())}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 text-rose-600 rounded-xl transition-colors font-semibold"
          >
            <Minus className="w-5 h-5" />
            <span className="hidden sm:inline">Decrease</span>
          </button>
          <button
            aria-label="Increment value"
            onClick={() => dispatch(increment())}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-indigo-50 hover:bg-indigo-100 active:bg-indigo-200 text-indigo-600 rounded-xl transition-colors font-semibold"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Increase</span>
          </button>
        </div>

        <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center">
                <span className="bg-white px-3 text-sm text-slate-400">Advanced Controls</span>
            </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
            <div className="flex gap-2">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Hash className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                        aria-label="Set increment amount"
                        value={incrementAmount}
                        onChange={(e) => setIncrementAmount(e.target.value)}
                        type="number"
                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                        placeholder="Enter amount"
                    />
                </div>
                <button
                    onClick={handleIncrementByAmount}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl shadow-lg shadow-slate-200 transition-all hover:shadow-xl active:scale-95 whitespace-nowrap"
                >
                    Add Amount
                </button>
            </div>
            
            <button
                onClick={() => dispatch(reset())}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium"
            >
                <RotateCcw className="w-4 h-4" />
                Reset Counter
            </button>
        </div>
      </div>
      <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 text-xs text-center text-slate-400">
        State managed by Redux Toolkit
      </div>
    </div>
  );
};