import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [author, setAuthor] = useState("mario");
    
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default reload
        const blog = { title, body, author }; // Create a blog object

        // Send data to backend using fetch
        fetch("http://localhost:8000/blogs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(blog)
        }).then((res) => {
            if (!res.ok) throw Error("Error saving data");
            console.log("New blog added!");
            // Redirect user to homepage
            navigate("/");
        }).catch(err => {
            console.error(err);
            alert("Backend (json-server) chalu nahi hai! Please run json-server.");
        });
    };

    return (
        <div className="create" style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
            <h2 style={{ color: '#f1356d', marginBottom: '20px' }}>This is Create Page</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <label style={{ fontWeight: 'bold' }}>Blog Title:</label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />

                <label style={{ fontWeight: 'bold' }}>Blog Body:</label>
                <textarea required value={body} onChange={(e) => setBody(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', minHeight: '100px' }}></textarea>

                <label style={{ fontWeight: 'bold' }}>Author:</label>
                <select value={author} onChange={(e) => setAuthor(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}>
                    <option value="mario">Mario</option>
                    <option value="yoshi">Yoshi</option>
                </select>

                <button style={{ backgroundColor: '#f1356d', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', marginTop: '10px' }}>Add Blog</button>
            </form>
        </div>
    );
}

export default Create;