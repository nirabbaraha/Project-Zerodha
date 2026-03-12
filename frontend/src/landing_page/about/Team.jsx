import React from "react";
function Team() {
  return (
    <>
      <div className="container mt-5">
        <div className="headingTeamPeople mt-5 mb-5">
          <h2 style={{ textAlign: "center" }}>People</h2>
        </div>
        <div
          className="row"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "40px 0 100px 0",
            margin: "0 auto",
            width: "80%",
          }}
        >
          <div className="col-5">
            <div
              className="image"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <img
                src="/media/images/nithinKamath.jpg"
                alt=""
                style={{ borderRadius: "50%", height: "300px" }}
              />
            </div>
            <div
              className="detail-info"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <p
                style={{
                  fontSize: "20px",
                  marginBottom: "0",
                }}
              >
                Nithin Kamath
              </p>
              <p
                style={{
                  fontSize: "12px",
                }}
              >
                Founder,CEO
              </p>
            </div>
          </div>
          <div
            className="col-7"
            style={{
              width: "50%",
              margin: "0 auto",
              paddingBottom: "100px",
            }}
          >
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on Homepage / TradingQnA / Twitter</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Team;
