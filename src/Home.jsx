import { useState, useEffect } from 'react';

const Home = () => {
  const [blogs, setBlogs] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data from our JSON server
    fetch('http://localhost:8000/blogs')
      .then(res => {
        if (!res.ok) throw Error("Could not fetch data");
        return res.json();
      })
      .then(data => {
        // Naye blogs ko sabse upar dikhane ke liye data.reverse() use karein
        setBlogs(data.reverse());
        setError(null);
      })
      .catch(err => {
        setError("Error: json-server chalu nahi hai ya port 8000 par run nahi ho raha.");
        console.error(err);
      });
  }, []);

  return (
    <div className="home" style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>All Blogs</h2>
      {error && <div style={{ color: 'red', fontWeight: 'bold' }}>{error}</div>}
      {!blogs && <p>Loading blogs...</p>}
      {blogs && blogs.map(blog => (
        <div className="blog-preview" key={blog.id} style={{ padding: '15px', margin: '15px 0', border: '1px solid #eee', borderRadius: '8px', boxShadow: '1px 3px 5px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#f1356d', marginBottom: '8px', marginTop: 0 }}>{ blog.title }</h3>
          <p style={{ fontSize: '14px', color: '#777', marginBottom: '10px' }}>Written by { blog.author }</p>
          <p style={{ lineHeight: '1.5' }}>{ blog.body }</p>
        </div>
      ))}
    </div>
  );
}

export default Home;