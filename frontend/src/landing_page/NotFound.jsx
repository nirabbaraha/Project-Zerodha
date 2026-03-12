import React from "react";

function NotFound() {
  return (
    <>
      <div
        className="container mt-5"
        style={{ textAlign: "center", padding: "50px 0", height:'100vh',display:'flex', justifyContent:'center',alignItem:'center',flexDirection:'column'}}
      >
        <div className="not-found" style={{display:'flex', justifyContent:'center',alignItem:'center',flexDirection:'column'}} >
          <h1 className="mb-3">404 Page Not Found</h1>
          <p className="mb-5">Page you are trying to redirect doesnot exist.</p>
        </div>
      </div>
    </>
  );
}
export default NotFound;
