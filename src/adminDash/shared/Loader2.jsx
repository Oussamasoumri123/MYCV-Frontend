import React from 'react';

export default function Loader2() {
  return (
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-gray-100 bg-opacity-75 z-50">
      <div className="inline-block h-24 w-24 animate-spin rounded-full border-8 border-solid border-greenTW border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]">
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
