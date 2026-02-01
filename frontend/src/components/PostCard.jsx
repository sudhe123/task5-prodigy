import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { FaHeart, FaRegHeart, FaComment } from 'react-icons/fa';

const PostCard = ({ post }) => {
    const { user, token } = useContext(AuthContext);
    const [likes, setLikes] = useState(post.likes);
    const [comments, setComments] = useState(post.comments);
    const [commentText, setCommentText] = useState('');
    const [showComments, setShowComments] = useState(false);

    const isLiked = likes.includes(user._id);

    const handleLike = async () => {
        try {
            const res = await axios.put(`http://localhost:5000/api/posts/${post._id}/like`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setLikes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://localhost:5000/api/posts/${post._id}/comment`, { text: commentText }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setComments(res.data);
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="card">
            <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
                <img
                    src={post.user.profilePic ? `http://localhost:5000${post.user.profilePic}` : 'https://via.placeholder.com/40'}
                    alt="avatar"
                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontWeight: 'bold' }}>{post.user.username}</span>
            </div>

            <p style={{ marginBottom: '1rem' }}>{post.text}</p>
            {post.image && (
                <img
                    src={`http://localhost:5000${post.image}`}
                    alt="Post content"
                    style={{ width: '100%', borderRadius: '0.5rem', marginBottom: '1rem' }}
                />
            )}

            <div className="flex gap-4" style={{ marginBottom: '1rem' }}>
                <button onClick={handleLike} className="btn flex items-center gap-2"
                    style={{ background: 'transparent', color: isLiked ? 'red' : 'inherit' }}>
                    {isLiked ? <FaHeart /> : <FaRegHeart />} {likes.length}
                </button>
                <button onClick={() => setShowComments(!showComments)} className="btn flex items-center gap-2" style={{ background: 'transparent' }}>
                    <FaComment /> {comments.length}
                </button>
            </div>

            {showComments && (
                <div>
                    <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem' }}>
                        {comments.map((comment, idx) => (
                            <div key={idx} style={{ background: '#f9fafb', padding: '0.5rem', borderRadius: '0.25rem', marginBottom: '0.5rem' }}>
                                <strong>User: </strong> {comment.text}
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleComment} className="flex gap-2">
                        <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="input-field"
                            placeholder="Write a comment..."
                            required
                        />
                        <button type="submit" className="btn btn-primary">Send</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default PostCard;
