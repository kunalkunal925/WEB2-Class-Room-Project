import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid #f2f2f2' }}>
      <h1 style={{ color: '#f1356d', margin: 0 }}>Dojo Blog</h1>
      <div className="links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Home</Link>
        <Link to="/create" style={{ textDecoration: 'none', color: 'white', backgroundColor: '#f1356d', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold' }}>New Blog</Link>
      </div>
    </nav>
  );
}

export default Navbar;