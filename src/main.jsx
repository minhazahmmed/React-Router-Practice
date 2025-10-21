import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Component/Root/Root.jsx'
import Home from './Component/Home/Home.jsx'
import Laptop from './Component/Laptop/Laptop.jsx'
import Mobile from './Component/Mobile/Mobile.jsx'
import Header from './Component/Header/Header.jsx'
import Users from './Component/Users/Users.jsx'
import Users2 from './Component/Users2/Users2.jsx'
import UserDetails from './Component/UserDetails/UserDetails.jsx'
import Posts from './Component/Posts/Posts.jsx'
import PostDetails from './Component/PostDetais/PostDetails.jsx'



const user2Data = fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())




const router = createBrowserRouter([
{
  path: "/",
  Component: Root,
  children: [
    {index: true, Component: Home},
    {path: "mobile", Component: Mobile},
    {path: "laptop", Component: Laptop},
    {path: "users",
      loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
       Component: Users
    },
   
    {
      path: "users2",
      element: <Suspense fallback={<p>Loading.....</p>}>
          <Users2 user2Data={user2Data}></Users2>
      </Suspense>
    },

     {
      path: "users/:userID",
      loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userID}`),
      Component: UserDetails,
    },
    {
      path: "/posts",
      loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
      Component: Posts
    },
    {
      path: "/posts/:postID",
      loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postID}`),
      Component: PostDetails
    },
   
   
  ]
},
 {
      path: "*",
      element: <h1>404: Not Found</h1>
    }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
