import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import Post from "../components/Post";

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get(`/users/${id}`).then((res) => setUser(res.data));
    API.get(`/posts?user.id=${id}&populate=user`).then((res) => setPosts(res.data.data));
  }, [id]);

  if (!user) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h2>{user.username}</h2>
      <p>{user.description}</p>
      {posts.map((p) => (
        <Post key={p.id} post={p} />
      ))}
    </div>
  );
}
