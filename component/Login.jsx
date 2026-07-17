import React from 'react'

export default function Login() {
  return (
    <>

  <div className="login">
       <div className="name">
        <h4>Name</h4>
        <input placeholder='Enter your name' />
       </div>

       <div className="email">
        <h4>E-mail</h4>
        <input placeholder='Enter your email' />
       </div>
       <div className="password">
            <h4>Password</h4>
            <input placeholder='Enter your Password'/>
            <h4>re -enter your password </h4>
          <input placeholder='Re-Enter your Password'/>



       </div>
       <button>Login</button>

   </div>

 



    </>
  )
}
