import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
    const postDetails = useLoaderData();
    const {title, body} = postDetails;
    const navigate = useNavigate();
  
    return (
        <div>
            <h2>Title: {title}</h2>
            <p>{body}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetails;