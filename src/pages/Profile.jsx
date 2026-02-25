import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import API from "../api";

export default function Profile() {
  const { user } = useSelector((s) => s.auth);
  const [username, setUsername] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setDesc(user.description || "");
    }
  }, [user]);

  const handleUpdate = async () => {
    await API.put(`/users/${user.id}`, { data: { username, description: desc } });
    alert("Profile updated!");
  };

  return (
    <div className="container">
      <h2>Profile</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} />
      <textarea value={desc} onChange={(e) => setDesc(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
