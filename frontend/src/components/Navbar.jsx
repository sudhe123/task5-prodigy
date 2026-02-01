import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{ background: 'white', padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>
            <div className="container flex justify-between items-center">
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>SocialApp</Link>
                <div className="flex gap-4 items-center">
                    {user ? (
                        <>
                            <Link to="/">Feed</Link>
                            <Link to={`/profile/${user.username}`}>Profile</Link>
                            <button onClick={onLogout} className="btn" style={{ color: 'red' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register" className="btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
