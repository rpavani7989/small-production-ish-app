import { Link } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";

const Nav = () => {
    return (
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <Link class="navbar-brand" to="/dashboard"><RxDashboard /></Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarText">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <Link class="nav-link" to="/campaign">Campaigns</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/lead">Leads</Link>
                        </li>
                    </ul>
                    <span class="navbar-text fw-bold">
                        {
                            localStorage.getItem("token") ?  <Link to="/">Logout</Link> : <Link to="/">Login</Link>
                        }
                    </span>
                </div>
            </div>
        </nav>
    );
}

export default Nav;