import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RideCard from '../components/RideCard';

export default function Home() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    fetch('/api/rides')
      .then(res => res.json())
      .then(data => setRides(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Available Rides</h1>
        {rides.length === 0 ? (
          <p>No rides available at the moment.</p>
        ) : (
          rides.map(ride => <RideCard key={ride.id} ride={ride} />)
        )}
      </main>
    </div>
  );
}