function Foot(){
    return (
    <footer className="bg-dark text-light pt-4">
      <div className="container">
        <div className="row">
          {/* Column 1 */}
          <div className="col-md-4 mb-3">
            <h5>My Company</h5>
            <p>
              Building amazing products for the web with love and care.
            </p>
          </div>

          {/* Column 2 */}
          <div className="col-md-4 mb-3">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#" className="text-light text-decoration-none">About</a></li>
              <li><a href="#" className="text-light text-decoration-none">Services</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4 mb-3">
            <h5>Follow Us</h5>
            <a href="#" className="text-light me-3"><i className="bi bi-facebook"></i> Facebook</a><br />
            <a href="#" className="text-light me-3"><i className="bi bi-twitter"></i> Twitter</a><br />
            <a href="#" className="text-light"><i className="bi bi-instagram"></i> Instagram</a>
          </div>
        </div>

        <hr className="border-light" />

        <div className="text-center pb-3">
          <small>&copy; {new Date().getFullYear()} My Company. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );

}
export default Foot;