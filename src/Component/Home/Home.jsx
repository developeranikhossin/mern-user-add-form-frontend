import React from 'react'
import "../../App.css"
import { useRef } from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {

  const [users, setUsers] = useState([]);

  const nameRef = useRef();
  const emailRef = useRef();
  const ImageRef = useRef();

  const userHandaler = (e) => {
    e.preventDefault()
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const Image = ImageRef.current.value;


    const newUser = { name: name, email: email , Image: Image}

    //  post method 
    fetch('http://localhost:4000/users', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newUser),
    })
      .then(res => res.json())
      .then(data => {
        if (data.acknowledged) {
          alert("data add sucessfull")
        }
        nameRef.current.value = ""
        emailRef.current.value = ""
        ImageRef.current.value = ""
      })
  }


  useEffect(() => {
    fetch('http://localhost:4000/users')
      .then(res => res.json())
      .then(data => { setUsers(data) })

  }, [users])

  // delete api

  const deleteHandaler = (id) => {
    const procedd = window.confirm("Do you really want ot delete ?");

    if (procedd) {
      const url = `http://localhost:4000/users/${id}`;
      fetch(url, {
        method: "DELETE",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(),
      })
        .then(res => res.json())
        .then(data => {
          if (data.deletedCount > 0) {
            alert("Data deleted successfull");
          };
        });
    }
  };

  return (
    <div>
      <div class="container">


        <div class="left-box">
          <h2>Add new user</h2>
          <div>
            <form action="" required>
              <input ref={nameRef} type="text" placeholder="Name" required />
              <input ref={emailRef} type="email" placeholder="Email" required />
              <input ref={ImageRef} type="text" placeholder='Image link' required/>
              <input className='buttonBtn' onClick={userHandaler} type="submit" value="Add User" />
            </form>
          </div>
        </div>


        <div class="right-box">
          <h2>Our Employees</h2>

          <table>
            <thead>
              <tr>
                <th>Profile</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {
                users.length === 0 ? <h2 style={{ color: 'yellow' }}>Loading....</h2> : users.map(user => (<tr key={user._id}>

                  <td><img className='Profile-img' src={user.Image} alt="" /></td>

                  <td>{user.name}</td>
                  <td>{user.email}</td>


                  <td>
                    <Link to={`/users/view/${user._id}`}><button class="btn edit">View</button></Link>
                    <Link to={`/users/update/${user._id}`}><button class="btn update">Update</button></Link>
                    <button onClick={() => deleteHandaler(user._id)} className="btn delete">Delete</button>
                  </td>
                </tr>))
              }
            </tbody>
          </table>

        </div>

      </div>
    </div>
  )
}

export default Home