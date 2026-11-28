import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Home from './home';

function App() {

  return (
    <>
      <Home />
      <Analytics />
    </>
  );
}



export default App;
