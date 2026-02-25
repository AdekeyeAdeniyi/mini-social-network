import { useSelector, useDispatch } from "react-redux";
import { likePost } from "../features/postsSlice";
import { Link } from "react-router-dom";

export default function Post({ post }) {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  const likes = post.attributes.like || 0;

  return (
    <div className="card">
      <Link to={`/user/${post.attributes.user.data.id}`}>{post.attributes.user.data.attributes.username}</Link>
      <p>{post.attributes.text}</p>
      <p>
        {likes} like{likes !== 1 ? "s" : ""}
      </p>
      {user && <button onClick={() => dispatch(likePost({ post, userId: user.id }))}>{post.attributes.users_likes?.includes(user.id) ? "Unlike" : "Like"}</button>}
    </div>
  );
}
