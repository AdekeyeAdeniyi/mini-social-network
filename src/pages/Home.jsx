import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, createPost } from "../features/postsSlice";
import Post from "../components/Post";

export default function Home() {
  const dispatch = useDispatch();
  const { list } = useSelector((s) => s.posts);
  const { user } = useSelector((s) => s.auth);
  const [text, setText] = useState("");

  useEffect(() => {
    if (user) dispatch(fetchPosts());
  }, [dispatch, user]);

  if (!user) return <div className="container">Welcome to My Social Network</div>;

  return (
    <div className="container">
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button
        onClick={() => {
          dispatch(createPost({ text, user: user.id }));
          setText("");
        }}>
        Post
      </button>

      {list.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
