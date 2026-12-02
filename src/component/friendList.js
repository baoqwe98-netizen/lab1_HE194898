import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends = [] }) {
  return (
    <div>
      <h3>My Friends</h3>
      <ul>
        {friends.map((friend) => (
          <FriendItem key={friend.id} friend={friend} />
        ))}
      </ul>
    </div>
  );
}

export default FriendList;