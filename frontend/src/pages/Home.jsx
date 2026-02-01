import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import PostCard from '../components/PostCard';

const Home = () => {
    const { token } = useContext(AuthContext);
    const [posts, setPosts] = useState([]);
    const [text, setText] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async () => {
        const res = await axios.get('http://localhost:5000/api/posts', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setPosts(res.data);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('text', text);
        if (file) formData.append('image', file);

        try {
            await axios.post('http://localhost:5000/api/posts', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setText('');
            setFile(null);
            fetchPosts();
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div>
            <div className="card">
                <form onSubmit={handleSubmit}>
                    <textarea
                        className="input-field"
                        placeholder="What's on your mind?"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        style={{ marginBottom: '1rem', resize: 'vertical', minHeight: '100px' }}
                    />
                    <div className="flex justify-between items-center">
                        <input type="file" onChange={(e) => setFile(e.target.files[0])} accept="image/*,video/*" />
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Posting...' : 'Post'}
                        </button>
                    </div>
                </form>
            </div>

            <div>
                {posts.map(post => (
                    <PostCard key={post._id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default Home;
