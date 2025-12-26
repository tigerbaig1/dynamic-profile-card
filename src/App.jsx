import React, { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import aliImg from "./images/ali.jpg";
import saraImg from "./images/sara.jpg";
import usmanImg from "./images/usman.jpg";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");

  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Ali Khan",
      bio: "Frontend Developer",
      avatar: aliImg,
      isFollowed: false,
    },
    {
      id: 2,
      name: "Sara Ahmed",
      bio: "UI/UX Designer",
      avatar: saraImg,
      isFollowed: true,
    },
    {
      id: 3,
      name: "Usman Ali",
      bio: "React Learner",
      avatar: usmanImg,
      isFollowed: false,
    },
  ]);

  // Toggle follow/unfollow
  const toggleFollow = (id) => {
    setProfiles(
      profiles.map((profile) =>
        profile.id === id
          ? { ...profile, isFollowed: !profile.isFollowed }
          : profile
      )
    );
  };

  // Log follow changes (Bonus)
  useEffect(() => {
    console.log("Follow state changed:", profiles);
  }, [profiles]);

  // Filter users by search
  const filteredProfiles = profiles.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`app ${theme}`}>
      <h1>Dynamic Profile Cards</h1>

      {/* Theme Toggle */}
     <div className="controls">
  <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
  </button>

  <input
    type="text"
    placeholder="Search user..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>


      <div className="card-container">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            bio={profile.bio}
            avatar={profile.avatar}
            isFollowed={profile.isFollowed}
            onToggleFollow={() => toggleFollow(profile.id)}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
