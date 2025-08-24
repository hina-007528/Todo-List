//rfc
import React from 'react'
import PropTypes from 'prop-types'
import {
  Link
} from 'react-router-dom';
export default function Navbar(props) {
  return (
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    {/* change a with link and href with to */}
    <Link class="navbar-brand" to="/">{props.title}</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" to="/about">{props.aboutText}</Link>
        </li>
      </ul>
       </div>
     {props.searchBar? <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>:""}
   
  </div>
</nav>
  )
}
Navbar.propTypes = {title: PropTypes.string.isRequired,
    aboutText: PropTypes.string.isRequired,
  searchBar:PropTypes.bool
}
Navbar.defaultProps={
    title:'Set title here',
    aboutText:'About text here',
searchBar:true
};
