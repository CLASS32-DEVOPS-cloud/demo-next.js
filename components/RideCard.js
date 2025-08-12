export default function RideCard({ ride }) {
  return (
    <div className="border rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg">{ride.from} → {ride.to}</h3>
          <p className="text-gray-600">Date: {ride.date}</p>
          <p className="text-gray-600">Time: {ride.time}</p>
          <p className="text-gray-600">Seats available: {ride.seats}</p>
        </div>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
          ${ride.price}
        </span>
      </div>
      <div className="mt-2">
        <p className="text-gray-700">Driver: {ride.driver}</p>
      </div>
    </div>
  );
}