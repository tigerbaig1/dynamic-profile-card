import React from "react";

function ProfileCard({ name, bio, avatar, isFollowed, onToggleFollow, theme }) {
  return (
    <div className={`card ${theme}`}>
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{bio}</p>

      <button
  onClick={onToggleFollow}
  className={isFollowed ? "unfollow" : "follow"}
>
  {isFollowed ? "Unfollow" : "Follow"}
</button>

    </div>
  );
}

export default ProfileCard;
