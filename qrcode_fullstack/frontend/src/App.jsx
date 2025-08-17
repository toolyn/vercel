import React from 'react';
import QRCodeGenerator from './components/QRCodeGenerator';

export default function App() {
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
      <QRCodeGenerator />
    </div>
  );
}
