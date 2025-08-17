import Newproduct from './react hooks/newproduct';
import Productlist from './react hooks/productlist';
import Mydashboard from './react hooks/dashboard';
import Orderlist from  './react hooks/orderlist'
import { HashRouter, Routes, Route, Link } from 'react-router-dom';

const logout = () => {
    localStorage.clear();
    window.location.reload();
};

function AdminHome() {
  return (
    <HashRouter>
      <nav className="navbar navbar-expand-md navbar-dark sticky-top bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <i className="fa fa-search fa-lg"></i> E-Commerce CRM
          </Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"
            aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse center" id="navbarCollapse">
            <ul className="navbar-nav ms-auto mb-2 mb-md-0">
              <li className="nav-item me-4">
                <Link className="nav-link active" to="/">
                  <i className="fa-solid fa-gears"></i> Dashboard
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link active" to="/productlist">
                  <i className="fa fa-tools"></i> Inventory
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link active" to="/newproduct">
                  <i className="fa fa-plus"></i> New Inventory
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link active" to="/manageorder">
                  <i className="fa fa-headset"></i> Manage Order
                </Link>
              </li>
            </ul>
          </div>

          <label className="text-warning">
            Welcome, {localStorage.getItem("name")}, <Link className="text-warning" onClick={logout}>Logout</Link>
          </label>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Mydashboard />} />
        <Route path="/newproduct" element={<Newproduct />} />
        <Route path="/productlist" element={<Productlist />} />
        <Route path="/manageorder" element={<Orderlist/>} />
      </Routes>
    </HashRouter>
  );
}

export default AdminHome;
