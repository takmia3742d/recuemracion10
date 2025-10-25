import { useState } from 'react';

function App() {
  const institutions = [
    {
      id: 1,
      name: 'Tecsup',
      description: 'Tecsup es una organización educativa privada sin fines de lucro, dedicada a formar y capacitar profesionales.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
      color: 'bg-blue-100'
    },
    {
      id: 2,
      name: 'IDAT',
      description: 'Instituto Idat con más de 35 años activando el potencial de los jóvenes. Entra y conoce nuestras carreras profesionales.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
      color: 'bg-gray-100'
    },
    {
      id: 3,
      name: 'Certus',
      description: 'Carreras con futuro laboral! Encuentra las carreras técnicas, certificaciones y diplomas que Certus tiene para ti.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
      color: 'bg-blue-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
          Aplicación - CHUMBILE 
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutions.map((institution) => (
            <div 
              key={institution.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`${institution.color} h-64 flex items-center justify-center overflow-hidden`}>
                <img 
                  src={institution.image} 
                  alt={institution.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  {institution.name}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {institution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;