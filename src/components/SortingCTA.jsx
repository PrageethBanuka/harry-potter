import React from 'react';
import { Link } from 'react-router-dom';

export default function SortingCTA() {
  return (
    <div className="p-6 rounded-3xl bg-linear-to-br from-[#071428]/70 to-[#08121a]/60 border border-white/6 shadow-xl flex flex-col lg:flex-row items-center gap-6">
      <div className="flex-1">
        <h3 className="text-xl font-serif text-white">Ready for the Sorting Ceremony?</h3>
        <p className="text-gray-300 mt-2">Step into the ceremony and discover which house suits your personality. There are surprises for each house!</p>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/sorting" className="px-5 py-3 rounded-lg bg-linear-to-r from-yellow-400 to-orange-400 font-semibold">Start Sorting</Link>
        <Link to="/about" className="px-5 py-3 rounded-lg border border-white/5">Learn More</Link>
      </div>
    </div>
  );
}
