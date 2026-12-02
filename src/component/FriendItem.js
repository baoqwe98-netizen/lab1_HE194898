import React from "react";

function FriendItem({ friend }) {
  return (
    <li>
      {friend.name} — <span>{friend.isOnline ? "Online" : "Offline"}</span>
    </li>
  );
}

export default FriendItem;