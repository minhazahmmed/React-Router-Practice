import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const {title,id} = post

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(`/posts/${id}`)
    }
    return (
        <div style={{border: "2px solid yellow"}}>
            <h2>Title: {title}</h2>
            <Link to={`/posts/${id}`}>
            <button>Show details</button>
            </Link>
            <button onClick={handleNavigate}>Show details {id}</button>
        </div>
    );
};

export default Post;