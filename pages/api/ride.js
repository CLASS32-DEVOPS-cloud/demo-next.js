let rides = [
  {
    id: 1,
    from: 'New York',
    to: 'Boston',
    date: '2023-06-15',
    time: '08:00',
    seats: 3,
    price: 25,
    driver: 'John Doe'
  },
  {
    id: 2,
    from: 'Chicago',
    to: 'Detroit',
    date: '2023-06-16',
    time: '14:30',
    seats: 2,
    price: 20,
    driver: 'Jane Smith'
  }
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(rides);
  } else if (req.method === 'POST') {
    const newRide = {
      id: rides.length + 1,
      ...req.body
    };
    rides.push(newRide);
    res.status(201).json(newRide);
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}