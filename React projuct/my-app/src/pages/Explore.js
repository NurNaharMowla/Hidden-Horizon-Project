
import React from "react";

function Explore({ destinations, go, setSelected }) {
  return (
    <section className="section">
      <h1>Explore Hidden Destinations</h1>
      <p>Discover beautiful places in Bangladesh.</p>

      <div className="destination-grid">
        {destinations.map(d => (
          <div className="destination-card" key={d.name}>
            <img src={d.image} alt={d.name} />
            <h3>{d.name}</h3>
            <p>{d.district}</p>
            <p>{d.type}</p>

            <button onClick={() => {
              setSelected(d);
              go("Destination");
            }}>
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Explore;
