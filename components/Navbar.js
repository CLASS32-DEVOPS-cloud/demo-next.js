import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white font-bold text-xl">RideShare</Link>
        <Link href="/offer-ride" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100">
          Offer a Ride
        </Link>
      </div>
    </nav>
  );
}