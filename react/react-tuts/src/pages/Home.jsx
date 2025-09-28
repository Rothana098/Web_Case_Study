import { useState, useEffect } from 'react';
import UserFrom from '../components/UserForm';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetchPosts();
  }, []);
  const fetchPosts = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const mockPosts = [
        { id: 1, title: "First Post", body: "This is my First post" },
        { id: 1, title: "Second Post", body: "This is my Second post" },
        { id: 1, title: "Third Post", body: "This is my Third post" },
      ];
      setPosts(mockPosts);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };
  
  if (loading) return <div>Loading posts..</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div className="app">
      <div className="content">
        <h1>Welcome to my website</h1>
      </div>
      <div className="post-list">
        <h2>Latest Post</h2>
        {posts.length === 0 ? (
          <p>No Post available</p>
        ) : (
          <ul>
            {posts.map((postItem) => (
              <li key={postItem.id}>
                <h3>{postItem.title}</h3>
                <p>{postItem.body}</p>
                <button>View Details...</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <UserFrom />
    </div>
  );
}

export default Home;
