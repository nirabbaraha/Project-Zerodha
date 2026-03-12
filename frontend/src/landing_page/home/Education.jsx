import React from "react";
function Education() {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-6">
            <img src="/media/images/varsity.png" alt="" />
          </div>
          <div className="col-6 d-flex flex-column justify-content-center">
            <h3 className="mb-4">Free and open market education</h3>
            <p className="mb-3">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              Varsity
              <i class="fa-solid fa-arrow-right"></i>
            </a>
            <p className="mt-3">
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              TradingQ&A
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
