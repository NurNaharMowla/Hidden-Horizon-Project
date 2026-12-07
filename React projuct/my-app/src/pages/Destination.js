
import React from "react";

function Destination({ selected, destinations, go, setSelected }) {
  if (!selected) {
    return <h2>Please select a destination.</h2>;
  }

  return (
    <section className="section detail-page">
      <button onClick={() => go("Explore")} className="back-btn">
        ← Back to Explore
      </button>

      <div className="detail-layout">
        <div>
          <img
            className="detail-image"
            src={selected.image}
            alt={selected.name}
          />

          <div className="detail-info">
            <h2>{selected.name}</h2>
            <p>📍 {selected.district}, Bangladesh</p>
            <p>⭐ Rating: 4.8 / 5</p>
            <p>🕒 Travel Time: {selected.time}</p>
            <p>💰 Budget: {selected.budget}</p>
            <p>
              Discover the natural beauty and unique experience
              of this destination.
            </p>
          </div>
        </div>

        <aside className="detail-side">
          <h3>Travel Information</h3>
          <p>Transport Options</p>
          <p>Food & Accommodation</p>
          <p>Nearby Attractions</p>

          <button onClick={() => go("Planner")}>
            Plan Your Trip
          </button>

          <button onClick={() => go("Explore")}>
            View More Destinations
          </button>
        </aside>
      </div>

      <h2>Related Destinations</h2>

      <div className="destination-grid">
        {destinations
          .filter(d => d.name !== selected.name)
          .slice(0, 3)
          .map(d => (
            <div
              className="destination-card"
              key={d.name}
              onClick={() => setSelected(d)}
            >
              <img src={d.image} alt={d.name} />
              <h3>{d.name}</h3>
            </div>
          ))}
      </div>
    </section>
  );
}

export default Destination;

