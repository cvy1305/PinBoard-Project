import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PinData } from "../context/PinContext";
import { Loading } from "../components/Loading";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

const PinPage = ({ user }) => {
  const params = useParams();
  const navigate = useNavigate();

  const {
    loading,
    fetchPin,
    pin,
    updatePin,
    addComment,
    deleteComment,
    deletePin,
  } = PinData();

  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState("");
  const [pinValue, setPinValue] = useState("");
  const [comment, setComment] = useState("");

  const editHandler = () => {
    if (pin) {
      setTitle(pin.title);
      setPinValue(pin.pin);
    }
    setEdit(!edit);
  };

  const updateHandler = () => {
    if (pin) {
      updatePin(pin._id, title, pinValue, setEdit);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (pin) {
      addComment(pin._id, comment, setComment);
    }
  };

  const deleteCommentHandler = (id) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      deleteComment(pin._id, id);
    }
  };

  const deletePinHandler = () => {
    if (window.confirm("Are you sure you want to delete this pin?")) {
      deletePin(pin._id, navigate);
    }
  };

  useEffect(() => {
    fetchPin(params.id);
  }, [params.id]);

  if (loading || !pin) {
    return <Loading />;
  }

  return (
    <div className="flex justify-center bg-gray-100 p-4 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg flex flex-col md:flex-row w-full max-w-4xl overflow-hidden">
        <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-200">
          {pin.image && (
            <img
              src={pin.image.url}
              alt={pin.title}
              className="object-cover w-full h-full"
            />
          )}
        </div>

        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-4">
              {edit ? (
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="common-input text-2xl font-bold flex-grow"
                  placeholder="Enter Title"
                />
              ) : (
                <h1 className="text-2xl font-bold break-words mr-4">{pin.title}</h1>
              )}

              {user && pin.owner && pin.owner._id === user._id && (
                <div className="flex items-center gap-4"> {/* ADDED GAP HERE */}
                  <button onClick={editHandler} className="text-xl text-gray-600 hover:text-blue-600 mt-2">
                    <FaEdit />
                  </button>
                  <button onClick={deletePinHandler} className="text-xl text-gray-600 hover:text-red-600 mt-2">
                    <MdDelete />
                  </button>
                </div>
              )}
            </div>

            {edit ? (
              <textarea
                value={pinValue}
                onChange={(e) => setPinValue(e.target.value)}
                className="common-input w-full mb-4"
                placeholder="Enter description"
                rows="3"
              />
            ) : (
              <p className="text-gray-700 mb-6 break-words">{pin.pin}</p>
            )}

            {edit && (
              <button
                className="bg-red-500 text-white py-2 px-4 rounded-full font-semibold hover:bg-red-600 mb-4 self-start"
                onClick={updateHandler}
              >
                Update
              </button>
            )}

            {pin.owner && (
              <div className="flex items-center border-b pb-4 mb-4">
                <Link to={`/user/${pin.owner._id}`} className="flex-shrink-0">
                  <div className="rounded-full h-12 w-12 bg-gray-300 flex items-center justify-center font-bold text-xl">
                    {pin.owner.name.slice(0, 1).toUpperCase()}
                  </div>
                </Link>
                <div className="ml-4">
                  <h2 className="text-lg font-semibold">{pin.owner.name}</h2>
                  <p className="text-gray-500">{pin.owner.followers.length} Followers</p>
                </div>
              </div>
            )}

            <h3 className="font-bold mb-3">Comments</h3>
            <div className="overflow-y-auto flex-grow max-h-64 pr-2">
              {pin.comments && pin.comments.length > 0 ? (
                pin.comments.map((c) => (
                  <div key={c._id} className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <Link to={`/user/${c.user}`}>
                        <div className="rounded-full h-10 w-10 bg-gray-300 flex items-center justify-center font-bold flex-shrink-0">
                          {c.name.slice(0, 1).toUpperCase()}
                        </div>
                      </Link>
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-gray-600 break-words">{c.comment}</p>
                      </div>
                    </div>
                    {user && c.user === user._id && (
                      <button onClick={() => deleteCommentHandler(c._id)} className="text-gray-500 hover:text-red-500 ml-2 mt-5">
                        <MdDelete />
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">Be the first to comment.</p>
              )}
            </div>
          </div>

          <form className="flex items-center mt-4 border-t pt-4" onSubmit={submitHandler}>
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 border rounded-full py-2 px-4"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
            <button type="submit" className="ml-2 bg-red-500 px-4 py-2 rounded-full text-white font-semibold">
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PinPage;
