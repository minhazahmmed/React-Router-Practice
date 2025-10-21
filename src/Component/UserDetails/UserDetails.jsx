import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const loadUserData = useLoaderData();
    const {website,name} = loadUserData;

    return (
        <div>
           <h3>User details here</h3> 
           <h3>Name: {name}</h3>
           <h5>Website: {website}</h5>
        </div>
    );
};

export default UserDetails;