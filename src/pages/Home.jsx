import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts");

      const p =
        res.data?.data ||
        res.data?.posts ||
        res.data ||
        [];

      setPosts(p);
    } catch (err) {
      console.error(err);
      setError("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading posts...</h2>;
  if (error) return <h3 style={{ color: "red", textAlign: "center" }}>{error}</h3>;

  return (
    <div style={{ maxWidth: "700px", margin: "auto", padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Latest Posts</h2>

      {user && (
        <div style={{ marginBottom: "20px", textAlign: "right" }}>
          <Link
            to="/create-post"
            style={{
              padding: "8px 14px",
              background: "#1976d2",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
            }}
          >
            ➕ Create New Post
          </Link>
        </div>
      )}

      {posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px",
            marginBottom: "15px",
          }}
        >
          <Link
            to={`/posts/${post.slug}`}
            style={{ fontSize: "20px", fontWeight: "bold", textDecoration: "none" }}
          >
            {post.title}
          </Link>

          <p style={{ fontSize: "13px", color: "#666" }}>
            By {post.author?.name || "Unknown"} —{" "}
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Home;
