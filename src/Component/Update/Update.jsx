import { Link, useParams } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import "./update.css"


const Update = () => {

  const id = useParams().id;
  const [users, setUsers] = useState({})

  useEffect(() => {
    const uri = `http://localhost:4000/users/${id}`;
    fetch(uri)
      .then(res => res.json())
      .then(data => {
        setUsers(data)
      })

  }, [])


  const UpdateHandeler = e => {
    e.preventDefault()
    const uri = `http://localhost:4000/users/${id}`;
    fetch(uri, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(users),
    })
      .then(res => res.json())
      .then(data => {
        if (data.acknowledged) {
          alert("data update sucessfully")
        }
      })
  }

  // nameUpdate

  const nameUpdate = e => {
    const name = e.target.value;
    const UpdateName = { name: name, email: users.email }
    setUsers(UpdateName)
  }

  // emailName


  const emailName = (e) => {
    const email = e.target.value;
    const UpdateEmail = { name: users.name, email: email }
    setUsers(UpdateEmail)
  }

  return (
    <div className='updateClass'>
      <Link to="/"><a href="/">Go To Home</a></Link>
      <h1>Update Profile Info</h1>
      <form className='upForm'>
        <input onChange={nameUpdate} type="text" value={users.name || ""} />
        <input onChange={emailName} type="email" value={users.email || ""} />
        <input onClick={UpdateHandeler} type="submit" value="Update" />
      </form>
    </div>
  )
}

export default Update