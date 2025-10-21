import React from 'react';
import Home from '../Home/Home';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Header/Header';
import "../Root/root.css";


const Root = () => {
    const navigation = useNavigation();
    const isNaviagtion = Boolean(navigation.location)
    return (
        <div>
           <Header></Header>
           {
            isNaviagtion && <span>Loading....</span>
           }

           <Outlet></Outlet>
        </div>
    );
};

export default Root;