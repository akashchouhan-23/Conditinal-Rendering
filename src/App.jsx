import React, { useState } from "react";
import Ragister from "./assets/Pages/Ragister";
import Loging from "./assets/Pages/Loging";

const App = () => {
  let [toggle, settoggle] = useState(false);

  let RagexObj = {
    Password:
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$",
    Email: "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/",
    Name: "const strictNameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;",
    Username: "/^[a-zA-Z0-9._]{3,20}$/",
  };

  let [UserInfo, setUserInfo] = useState({
    Name: "",
    Email: "",
    Password: "",
    Username: "",
  });

  return (
    <div>
      {toggle ? ( <Ragister settoggle={settoggle} RagexObj={RagexObj} />) 
      : ( <Loging settoggle={settoggle} RagexObj={RagexObj} />)}
    </div>
  );
};

export default App;
