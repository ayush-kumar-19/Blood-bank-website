import React from "react";

function LoginComponent(){

return(
<div style={{textAlign:"center",marginTop:"50px"}}>
<h2>Login Component (React)</h2>

<input placeholder="Username" /><br/><br/>
<input type="password" placeholder="Password" /><br/><br/>

<button>Login</button>

</div>
);

}

export default LoginComponent;