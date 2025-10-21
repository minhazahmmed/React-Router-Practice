import React from 'react';
import { Link } from 'react-router';


const User = ({user}) => {
    
    const {name,username,email,phone} = user;
    const userStyle = {
        border: "2px solid red",
        padding: "2px",
        marginBottom: "20px",
    borderRadius: "15px"    
}
    return (
        <div style={userStyle}>
        <h4>Name: {name}</h4>
        <p>Username: {username}</p>
        <p>Email: {email}</p>
        <p>Phone: {phone}</p>
        <Link to={`${user.id}`}> Show details </Link>
        </div>
    );
};

export default User;