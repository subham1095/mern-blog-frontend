import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const PostDetails = () => {
  const { slug } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPost = async () => {
    try {
      const res = await api.get(`/posts/${slug}`);
      setPost(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${slug}`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const token = localStorage.getItem("accessToken");
      await api.post(
        `/comments/${slug}`,
        { text: commentText },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCommentText("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchPost(), fetchComments()]);
      setLoading(false);
    };
    loadData();
  }, [slug]);

  if (loading) return <h2>Loading...</h2>;
  if (!post) return <h2>Post not found</h2>;

  return (
    <div style={{ maxWidth: "700px", margin: "auto", padding: "20px" }}>
      <h1>{post.title}</h1>
      <p style={{ color: "#666" }}>
        {new Date(post.createdAt).toLocaleString()}
      </p>

      <p style={{ marginTop: "20px" }}>{post.content}</p>

      <hr style={{ margin: "30px 0" }} />

      <h3>Comments ({comments.length})</h3>

      {comments.length === 0 && <p>No comments yet.</p>}

      {comments.map((c) => (
        <div
          key={c._id}
          style={{
            padding: "10px 0",
            borderBottom: "1px solid #eee",
            marginBottom: "5px",
          }}
        >
          <p style={{ margin: 0 }}>{c.text}</p>
          <small style={{ color: "#666" }}>
            {c.user?.name || "Unknown"} —{" "}
            {new Date(c.createdAt).toLocaleDateString()}
          </small>
        </div>
      ))}

      {user && (
        <form onSubmit={handleAddComment} style={{ marginTop: "20px" }}>
          <textarea
            rows="3"
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
          <button type="submit" style={{ marginTop: "8px" }}>
            Add Comment
          </button>
        </form>
      )}

      {!user && <p style={{ marginTop: "10px" }}>Login to comment.</p>}
    </div>
  );
};

export default PostDetails;
