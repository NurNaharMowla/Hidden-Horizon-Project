
import React, { useState } from "react";

function TravelPlanner({ destinations, setSelected }) {
  const [people, setPeople] = useState(1);
  const [transport, setTransport] = useState(0);
  const [food, setFood] = useState(0);
  const [accommodation, setAccommodation] = useState(0);
  const [other, setOther] = useState(0);
  const [total, setTotal] = useState(null);

  const calculate = () => {
    const cost =
      (Number(transport) +
        Number(food) +
        Number(accommodation) +
        Number(other)) * people;

    setTotal(cost);
  };

  return (
    <section className="section planner-page">
      <h1>Travel Planner</h1>
      <p>Plan your trip & estimate your cost.</p>

      <div className="planner-layout">
        <div className="planner-form">
          <h3>Plan Your Journey</h3>

          <label>Destination</label>
          <select
            onChange={e =>
              setSelected(
                destinations.find(d => d.name === e.target.value) ||
                destinations[0]
              )
            }
          >
            {destinations.map(d => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          <label>Travel Date</label>
          <input type="date" />

          <label>Return Date</label>
          <input type="date" />

          <label>Number of People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={e =>
              setPeople(Math.max(1, Number(e.target.value)))
            }
          />

          <label>Transport Cost (per person)</label>
          <input
            type="number"
            value={transport}
            onChange={e => setTransport(e.target.value)}
          />

          <label>Food Cost (per person)</label>
          <input
            type="number"
            value={food}
            onChange={e => setFood(e.target.value)}
          />

          <label>Accommodation Cost (per person)</label>
          <input
            type="number"
            value={accommodation}
            onChange={e => setAccommodation(e.target.value)}
          />

          <label>Other Cost (per person)</label>
          <input
            type="number"
            value={other}
            onChange={e => setOther(e.target.value)}
          />

          <button onClick={calculate}>Calculate Cost</button>
        </div>

        <div className="cost-card">
          <h3>Estimated Cost Breakdown</h3>
          <p>Transport <strong>৳{Number(transport) * people}</strong></p>
          <p>Food <strong>৳{Number(food) * people}</strong></p>
          <p>Accommodation <strong>৳{Number(accommodation) * people}</strong></p>
          <p>Other <strong>৳{Number(other) * people}</strong></p>

          <hr />

          <h2>
            Total: ৳{total === null ? "0" : total.toLocaleString("en-BD")}
          </h2>

          <p>For {people} person(s)</p>
          <p>Plan Smart, Travel Happy!</p>
        </div>
      </div>
    </section>
  );
}

export default TravelPlanner;
