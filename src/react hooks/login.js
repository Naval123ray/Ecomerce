import { useState, useRef } from "react";

const MyLogin = () => {
  const emailid = useRef("");
  const password = useRef("");
  const [message, setMessage] = useState("Enter Login Details");

  const loginCheck = (e) => {
    e.preventDefault();

    const email = emailid.current.value.trim();
    const pass = password.current.value.trim();

    if (!email || !pass) {
      setMessage("Both fields are required!");
      return;
    }

    setMessage("Please Wait... Authenticating...");

    fetch("http://localhost:1234/account")
      .then((response) => response.json())
      .then((allaccount) => {
        const user = allaccount.find(
          (account) => account.email === email && account.password === pass
        );

        if (user) {
          setMessage("Success, Redirecting...");
          localStorage.setItem("token", user.id);
          localStorage.setItem("usertype", user.type);
          localStorage.setItem("name", user.fullname);
          window.location.reload();
        } else {
          setMessage("Invalid email or password.");
        }
      })
      .catch((err) => {
        setMessage("Server error. Please try again later.");
        console.error("Login error:", err);
      });
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-xl-4"></div>
        <div className="col-xl-4">
          <p className="text-center text-danger fw-bold">{message}</p>
          <form onSubmit={loginCheck}>
            <div className="card border-0 shadow-lg">
              <div className="card-header bg-danger text-white">
                <i className="fa fa-lock"></i> Login
              </div>
              <div className="card-body">
                <div className="mb-4">
                  <p>Email Id</p>
                  <input type="text" className="form-control" ref={emailid} />
                </div>

                <div className="mb-4">
                  <p>Password</p>
                  <input type="password" className="form-control" ref={password} />
                </div>
              </div>
              <div className="card-footer text-center">
                <button type="submit" className="btn btn-info">
                  Login <i className="fa fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
        <div className="col-xl-4"></div>
      </div>
    </div>
  );
};

export default MyLogin;
