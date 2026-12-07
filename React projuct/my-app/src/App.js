
import React, { useState } from "react";
import "./App.css";

import Navbar from "./components/Navabar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Destination from "./pages/Destination";
import TravelPlanner from "./pages/Planner";
import Login from "./pages/Login";
import { Community, CommunityBanner } from "./pages/Community";

const destinations = [
  { name: "Nafakhum Waterfall", district: "Bandarban", type: "Waterfalls", budget: "High", time: "6+ hours", image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600" },
  { name: "Sitapahar", district: "Rangamati", type: "Hills", budget: "Medium", time: "3-6 hours", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600" },
  { name: "Kaptai Lake", district: "Rangamati", type: "Rivers", budget: "Low", time: "1-2 hours", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600" },
  { name: "Rangamati", district: "Rangamati", type: "Hills", budget: "Medium", time: "3-6 hours", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600" },
  { name: "Jaflong", district: "Sylhet", type: "Historical Sites", budget: "Low", time: "3-6 hours", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600" },
  { name: "Tanguar Haor", district: "Sunamganj", type: "Rivers", budget: "Medium", time: "6+ hours", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600" }
];

function App() {
  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(destinations[0]);

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All Districts");
  const [type, setType] = useState("All Types");
  const [budget, setBudget] = useState("All");

  const [posts, setPosts] = useState([
    { name: "Travel Explorer", text: "Exploring the beautiful hills of Bangladesh!", likes: 556, comments: 123 }
  ]);
  const [newPost, setNewPost] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [people, setPeople] = useState(1);
  const [transport, setTransport] = useState(1500);
  const [food, setFood] = useState(600);
  const [accommodation, setAccommodation] = useState(1000);
  const [other, setOther] = useState(500);
  const [total, setTotal] = useState(null);

  const go = (name) => {
    setPage(name);
    window.scrollTo(0, 0);
  };

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) &&
    (district === "All Districts" || d.district === district) &&
    (type === "All Types" || d.type === type) &&
    (budget === "All" || d.budget === budget)
  );

  const addPost = () => {
    if (!newPost.trim()) return;
    setPosts([{ name: "You", text: newPost, likes: 0, comments: 0 }, ...posts]);
    setNewPost("");
  };

  const calculate = () => {
    setTotal((Number(transport) + Number(food) + Number(accommodation) + Number(other)) * Number(people));
  };

  return (
    <div className="app">
      <Navbar go={go} />

      {page === "Home" && (
        <Home
          go={go}
          search={search}
          setSearch={setSearch}
          destinations={destinations}
          setSelected={setSelected}
          CommunityBanner={CommunityBanner}
        />
      )}

      {page === "Explore" && (
        <Explore
          go={go}
          destinations={filtered}
          search={search}
          setSearch={setSearch}
          district={district}
          setDistrict={setDistrict}
          type={type}
          setType={setType}
          budget={budget}
          setBudget={setBudget}
          setSelected={setSelected}
        />
      )}

      {page === "Destination" && (
        <Destination
          selected={selected}
          destinations={destinations}
          go={go}
          setSelected={setSelected}
        />
      )}

      {page === "Community" && (
        <Community
          newPost={newPost}
          setNewPost={setNewPost}
          addPost={addPost}
          posts={posts}
        />
      )}

      {page === "Planner" && (
        <TravelPlanner
          destinations={destinations}
          selected={selected}
          setSelected={setSelected}
          people={people}
          setPeople={setPeople}
          transport={transport}
          setTransport={setTransport}
          food={food}
          setFood={setFood}
          accommodation={accommodation}
          setAccommodation={setAccommodation}
          other={other}
          setOther={setOther}
          total={total}
          calculate={calculate}
        />
      )}

      {page === "Login" && (
        <Login
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          fullName={fullName}
          setFullName={setFullName}
          username={username}
          setUsername={setUsername}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          agreeTerms={agreeTerms}
          setAgreeTerms={setAgreeTerms}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          rememberMe={rememberMe}
          setRememberMe={setRememberMe}
          showForgotPassword={showForgotPassword}
          setShowForgotPassword={setShowForgotPassword}
        />
      )}

      <Footer go={go} />
    </div>
  );
}

export default App;
