import React from "react";

function Footer() {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="row">
          {/* Logo and Copyright */}
          <div className="col-lg-3 col-md-6 mb-4">
            <img
              src="/media/images/logo.svg"
              alt="Zerodha Logo"
              className="footer-logo"
            />
            <p className="footer-copyright">
              © 2010 - 2026, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>

            <ul className="social-links">
              <li>
                <a href="#" aria-label="Twitter">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
              </li>
              <li>
                <a href="#" aria-label="Facebook">
                  <i className="fa-brands fa-facebook"></i>
                </a>
              </li>
              <li>
                <a href="#" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
              </li>
              <li>
                <a href="#" aria-label="LinkedIn">
                  <i className="fa-brands fa-linkedin"></i>
                </a>
              </li>
            </ul>
            <hr />
            <ul className="social-links" style={{ marginTop: "10px" }}>
              <li>
                <a href="#" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
              </li>
              <li>
                <a href="#" aria-label="YouTube">
                  <i className="fa-brands fa-youtube"></i>
                </a>
              </li>
              <li>
                <a href="#" aria-label="Telegram">
                  <i className="fa-brands fa-telegram"></i>
                </a>
              </li>
            </ul>
          </div>

          {/* About Section */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5>About</h5>
            <ul className="list-unstyled">
              <li>
                <a href="">Open demat account</a>
              </li>
              <li>
                <a href="">Minor demat account</a>
              </li>
              <li>
                <a href="">NRI demat account</a>
              </li>
              <li>
                <a href="">Commodity</a>
              </li>
              <li>
                <a href="">Dematerialisation</a>
              </li>
              <li>
                <a href="">Fund transfer</a>
              </li>
              <li>
                <a href="">MTF</a>
              </li>
              <li>
                <a href="">Referral program</a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5>Support</h5>
            <ul className="list-unstyled">
              <li>
                <a href="">Contact us</a>
              </li>
              <li>
                <a href="">Support portal</a>
              </li>
              <li>
                <a href="">How to file a complaint?</a>
              </li>
              <li>
                <a href="">Status of your complaints</a>
              </li>
              <li>
                <a href="">Bulletin</a>
              </li>
              <li>
                <a href="">Circular</a>
              </li>
              <li>
                <a href="">Z-Connect blog</a>
              </li>
              <li>
                <a href="">Downloads</a>
              </li>
            </ul>
          </div>

          {/* Account Section */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5>Account</h5>
            <ul className="list-unstyled">
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Philosophy</a>
              </li>
              <li>
                <a href="">Press & media</a>
              </li>
              <li>
                <a href="">Careers</a>
              </li>
              <li>
                <a href="">Zerodha Cares (CSR)</a>
              </li>
              <li>
                <a href="">Zerodha.tech</a>
              </li>
              <li>
                <a href="">Open source</a>
              </li>
            </ul>
          </div>

          {/* Quicklink Section */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Quicklink</h5>
            <ul className="list-unstyled">
              <li>
                <a href="">Upcoming IPOs</a>
              </li>
              <li>
                <a href="">Brokerage charges</a>
              </li>
              <li>
                <a href="">Market holidays</a>
              </li>
              <li>
                <a href="">Economic calendar</a>
              </li>
              <li>
                <a href="">Calculators</a>
              </li>
              <li>
                <a href="">Markets</a>
              </li>
              <li>
                <a href="">Sectors</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="row mt-5 footer-disclaimer">
          <div className="col-12">
            <p>
              Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI
              Registration no.: INZ000031633 CDSL/NSDL: Depository services
              through Zerodha Broking Ltd. – SEBI Registration no.:
              IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154,
              4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar
              4th Phase, Bengaluru - 560078, Karnataka, India. For any
              complaints pertaining to securities broking please write to
              complaints@zerodha.com, for DP related to dp@zerodha.com. Please
              ensure you carefully read the Risk Disclosure Document as
              prescribed by SEBI | ICF
            </p>
            <p>
              Procedure to file a complaint on SEBI SCORES: Register on SCORES
              portal. Mandatory details for filing complaints on SCORES: Name,
              PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
              Communication, Speedy redressal of the grievances
            </p>
            <p style={{ color: "#387ed1", fontWeight: "500" }}>
              Smart Online Dispute Resolution | Grievances Redressal Mechanism
            </p>
            <p>
              Investments in securities market are subject to market risks; read
              all the related documents carefully before investing.
            </p>
            <p>
              Attention investors: 1) Stock brokers can accept securities as
              margins from clients only by way of pledge in the depository
              system w.e.f September 01, 2020. 2) Update your e-mail and phone
              number with your stock broker / depository participant and receive
              OTP directly from depository on your e-mail and/or mobile number
              to create pledge. 3) Check your securities / MF / bonds in the
              consolidated account statement issued by NSDL/CDSL every month.
            </p>
            <p>
              "Prevent unauthorised transactions in your account. Update your
              mobile numbers/email IDs with your stock brokers. Receive
              information of your transactions directly from Exchange on your
              mobile/email at the end of the day. Issued in the interest of
              investors. KYC is one time exercise while dealing in securities
              markets - once KYC is done through a SEBI registered intermediary
              (broker, DP, Mutual Fund etc.), you need not undergo the same
              process again when you approach another intermediary." Dear
              Investor, if you are subscribing to an IPO, there is no need to
              issue a cheque. Please write the Bank account number and sign the
              IPO application form to authorize your bank to make payment in
              case of allotment. In case of non allotment the funds will remain
              in your bank account. As a business we don't give stock tips, and
              have not authorized anyone to trade on behalf of others. If you
              find anyone claiming to be part of Zerodha and offering such
              services, please create a ticket here.
            </p>
            <p>
              *Customers availing insurance advisory services offered by Ditto
              (Tacterial Consulting Private Limited | IRDAI Registered Corporate
              Agent (Composite) License No CA0738) will not have access to the
              exchange investor grievance redressal forum, SEBI SCORES/ODR, or
              arbitration mechanism for such products.
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <ul className="footer-bottom-links">
              <li>NSE</li>
              <li>BSE</li>
              <li>MCX</li>
              <li>Terms & conditions</li>
              <li>Policies & procedures</li>
              <li>Privacy policy</li>
              <li>Disclouser</li>
              <li>For investor's attention</li>
              <li>Inverstor Charters</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
