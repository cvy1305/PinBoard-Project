import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PinData } from "../context/PinContext";
import PinCard from "../components/PinCard";
import { UserData } from "../context/UserContext";

const UserProfile = ({ user: loggedInUser }) => {
  const params = useParams();
  // Initialize user state as null for better loading checks
  const [user, setUser] = useState(null);
  const [isFollow, setIsFollow] = useState(false);

  const { followUser } = UserData();
  const { pins } = PinData();

  // Function to fetch user data
  async function fetchUser() {
    try {
      const { data } = await axios.get(`/api/user/${params.id}`);
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  }

  // Effect to fetch user data when the component mounts or ID changes
  useEffect(() => {
    fetchUser();
  }, [params.id]);

  // Effect to determine if the logged-in user is following this profile
  useEffect(() => {
    if (user && user.followers && loggedInUser) {
      setIsFollow(user.followers.includes(loggedInUser._id));
    }
  }, [user, loggedInUser]);

  // Handler for the follow/unfollow button
  const followHandler = () => {
    if (user) {
      setIsFollow(!isFollow);
      followUser(user._id, fetchUser);
    }
  };

  // Filter pins owned by the current user profile
  const userPins = user ? pins.filter((pin) => pin.owner === user._id) : [];

  // Display a loading state while user data is being fetched
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <div className="p-6 w-full">
          <div className="flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-3xl text-gray-700">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
            </div>
          </div>

          <h1 className="text-center text-2xl font-bold mt-4">{user.name}</h1>
          <p className="text-center text-gray-600 mt-2">{user.email}</p>

          {/* CORRECTED: Changed the parent <p> to a <div> and children to <span> */}
          <div className="flex justify-center items-center text-center gap-4 text-gray-600 mt-2">
            <span>{user.followers.length} followers</span>
            <span>{user.following.length} following</span>
          </div>

          {loggedInUser && user._id !== loggedInUser._id && (
            <div className="flex justify-center mt-4">
              <button
                onClick={followHandler}
                className={`px-6 py-2 rounded-full font-semibold text-white ${
                  isFollow ? "bg-gray-500" : "bg-red-500"
                }`}
              >
                {isFollow ? "Unfollow" : "Follow"}
              </button>
            </div>
          )}

          <div className="mt-6 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
  {userPins && userPins.length > 0 ? (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {userPins.map((e) => (
        <PinCard key={e._id} pin={e} />
      ))}
    </div>
  ) : (
    <p className="text-center text-gray-600">No Pins Yet</p>
  )}
</div>

        </div>
      </div>
    </div>
  );
};

export default UserProfile;
