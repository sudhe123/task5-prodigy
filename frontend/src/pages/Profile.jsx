import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import PostCard from '../components/PostCard';

const Profile = () => {
    const { username } = useParams();
    const { token, user: currentUser } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [file, setFile] = useState(null);
    const [bio, setBio] = useState('');
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/users/${username}`);
                setProfile(res.data);
                setBio(res.data.bio);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchUserPosts = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/posts/user/${username}`);
                setPosts(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchProfile();
        fetchUserPosts();
    }, [username]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('bio', bio);
        if (file) formData.append('profilePic', file);

        try {
            const res = await axios.put('http://localhost:5000/api/users/profile', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setProfile({ ...profile, bio: res.data.bio, profilePic: res.data.profilePic });
            setEditing(false);
        } catch (err) {
            console.error(err);
        }
    };

    if (!profile) return <div>Loading...</div>;

    const isOwnProfile = currentUser && currentUser.username === profile.username;

    return (
        <div>
            <div className="card flex gap-4 items-start">
                <img
                    src={profile.profilePic ? `http://localhost:5000${profile.profilePic}` : 'https://via.placeholder.com/150'}
                    alt="Profile"
                    style={{ width: 150, height: 150, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                    <div className="flex justify-between items-start">
                        <h2>{profile.username}</h2>
                        {isOwnProfile && (
                            <button onClick={() => setEditing(!editing)} className="btn btn-primary">
                                {editing ? 'Cancel' : 'Edit Profile'}
                            </button>
                        )}
                    </div>

                    {!editing ? (
                        <p style={{ marginTop: '1rem', color: '#6B7280' }}>{profile.bio || 'No bio yet.'}</p>
                    ) : (
                        <form onSubmit={handleUpdate} style={{ marginTop: '1rem' }}>
                            <div className="input-group">
                                <label>Bio</label>
                                <textarea className="input-field" value={bio} onChange={e => setBio(e.target.value)} />
                            </div>
                            <div className="input-group">
                                <label>Profile Picture</label>
                                <input type="file" onChange={e => setFile(e.target.files[0])} />
                            </div>
                            <button type="submit" className="btn btn-primary">Save Changes</button>
                        </form>
                    )}
                </div>
            </div>

            <h3>Posts</h3>
            <div>
                {posts.map(post => (
                    <PostCard key={post._id} post={post} />
                ))}
                {posts.length === 0 && <p>No posts yet.</p>}
            </div>
        </div>
    );
};

export default Profile;
