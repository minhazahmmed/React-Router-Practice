import React, { use } from 'react';

const Users2 = ({user2Data}) => {
    const users2Data = use(user2Data);
    console.log("Users 2 data are here: ",users2Data)
    return (
        <div>
            <h2>This is user 2 data</h2>
        </div>
    );
};

export default Users2;