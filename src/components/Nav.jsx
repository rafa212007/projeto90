import {Link} from "react-router-dom"

const Nav = () => {
  return (
    <header>
        <nav>
            <ul>
                <Link to="/">Home</Link>
                <Link to="/produto">Produto</Link>
                <Link to="/Cliente">Cliente</Link>
            </ul>
        </nav>
    </header>

  )
}

export default Nav
