import React from "react";
import { PinData } from "../context/PinContext";
import PinCard from "../components/PinCard";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";

const Account = ({ user }) => {
  const navigate = useNavigate();
  const { setIsAuth, setUser } = UserData();

  const logoutHandler = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      toast.success(data.message);
      navigate("/login");
      setIsAuth(false);
      setUser(null); // Set user to null on logout
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const { pins } = PinData();

  // Ensure user and pins exist before filtering
  const userPins = user && pins ? pins.filter((pin) => pin.owner === user._id) : [];

  // Prevent rendering if user is not available
  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <div className="p-6 w-full">
          <div className="flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-3xl text-gray-700 font-semibold">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
            </div>
          </div>

          <h1 className="text-center text-2xl font-bold mt-4">{user.name}</h1>
          <p className="text-center text-gray-600 mt-2">{user.email}</p>

          {/* ADDED: Followers and Following Counts */}
          <div className="flex justify-center items-center text-center gap-4 text-gray-600 mt-2">
            {user.followers && (
              <span>{user.followers.length} followers</span>
            )}
            {user.following && (
              <span>{user.following.length} following</span>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <button
              onClick={logoutHandler}
              className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          <div className="mt-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
            <h2 className="text-xl font-semibold mb-4 text-center">Your Pins</h2>
            {userPins && userPins.length > 0 ? (
              <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                {userPins.map((e) => (
                  <PinCard key={e._id} pin={e} />
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-600 mt-8">You haven't created any pins yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
