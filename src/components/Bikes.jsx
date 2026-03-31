import React from "react";

const bikes = [
  {
    id: 1,
    name: "Mountain Bike",
    image:
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    name: "Road Bike",
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    name: "Electric Bike",
    image:
      "https://images.unsplash.com/photo-1593764592116-bfb2a97c642a?auto=format&fit=crop&w=1200&q=80",
  },
];

const Bikes = () => {
  return (
    <section id="bikes" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Bikes
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => (
            <div
              key={bike.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={bike.image}
                alt={bike.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-5">
                <h3 className="text-2xl font-semibold">{bike.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bikes;