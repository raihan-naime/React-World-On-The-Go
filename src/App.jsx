import React, { Suspense } from 'react';
import Countries from './Component/Countries/Countries';

const App = () => {

  const countriesPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json())
  return (
    <div className=''>
      <Suspense fallback={<p>Loading...</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </div>
  );
};

export default App;