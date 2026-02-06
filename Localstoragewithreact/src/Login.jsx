import { Route, Routes } from "react-router-dom"    

function Login(){

    return(
        <>
       <h1>this is login page </h1>

  <form>
    <label>Username</label><br />
    <input type="text" name="username" placeholder="Enter username" /><br /><br />

    <label>Password</label><br />
    <input type="password" name="password" placeholder="Enter password" /><br /><br />

    <input type="submit" value="Login" />
  </form>


        </>
    )
}

export default Login
