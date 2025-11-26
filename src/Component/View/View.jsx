import React from 'react'
import { Link, useParams } from 'react-router-dom'
import "./View.css"
import { useEffect } from 'react';
import { useState } from 'react';

const View = () => {
 const [users, setUsers] = useState([])
    const id = useParams().id;
    useEffect(()=>{
        const uri = `http://localhost:4000/users/${id}`
        fetch(uri)
        .then(res => res.json())
        .then(data => {
            setUsers(data)
        })
    },[])

    return (
        <div className=''>
            <div>
                <Link to={"/"}>
                    <button className='Button-Home'>Go To Home</button>
                </Link>
            </div>
            <div>
                <h1>Hello, Your Name: {users.name}</h1>
                <h3>Your Email: {users.email}</h3>
            </div>
        </div>
    )
}

export default View