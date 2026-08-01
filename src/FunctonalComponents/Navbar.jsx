import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import EditionBar from './EditionBar'

export default function Navbar(props) {
  let [search, setSearch] = useState("")
  const { currentUser, logout, isLoggedIn } = useAuth()
  const navigate = useNavigate()

  function postSearch(e) {
    e.preventDefault()
    props.changeSearch(search)
    setSearch("")
  }

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg app-navbar sticky-top">
        <div className="container-fluid">
          <NavLink className="navbar-brand masthead-brand" to="/" onClick={() => props.changeSearch("")}>
            <span className="masthead-mark">
              <span className="material-symbols-outlined">newspaper</span>
            </span>
            <span className="masthead-text">
              <span className="masthead-title">The News<em>App</em></span>
              <span className="masthead-tagline">Daily &middot; Trusted &middot; Verified</span>
            </span>
          </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {isLoggedIn && (
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item"><NavLink className="nav-link" to="/All" onClick={() => props.changeSearch("")}>All</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Politics" onClick={() => props.changeSearch("")}>Politics</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Crime" onClick={() => props.changeSearch("")}>Crime</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Science" onClick={() => props.changeSearch("")}>Science</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Technology" onClick={() => props.changeSearch("")}>Technology</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Entertainment" onClick={() => props.changeSearch("")}>Entertainment</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/Sports" onClick={() => props.changeSearch("")}>Sports</NavLink></li>
                <li className="nav-item dropdown">
                  <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" style={{ cursor: 'pointer' }}>
                    Other
                  </span>
                  <ul className="dropdown-menu">
                    <li><NavLink className="dropdown-item" to="/Cricket" onClick={() => props.changeSearch("")}>Cricket</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/IPL" onClick={() => props.changeSearch("")}>IPL</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/Economics" onClick={() => props.changeSearch("")}>Economics</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/International" onClick={() => props.changeSearch("")}>International</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/India" onClick={() => props.changeSearch("")}>India</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/Jokes" onClick={() => props.changeSearch("")}>Jokes</NavLink></li>
                  </ul>
                </li>
                <li className="nav-item dropdown">
                  <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false" style={{ cursor: 'pointer' }}>
                    Language
                  </span>
                  <ul className="dropdown-menu">
                    <li><button className="dropdown-item" onClick={() => props.changeLanguage("hi")}>Hindi</button></li>
                    <li><button className="dropdown-item" onClick={() => props.changeLanguage("en")}>English</button></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/video-news">
                    <span className="material-symbols-outlined me-1 nav-icon">play_circle</span>
                    Videos
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/city-news">
                    <span className="material-symbols-outlined me-1 nav-icon">location_on</span>
                    City News
                  </NavLink>
                </li>
              </ul>
            )}

            {isLoggedIn && (
              <form className="d-flex me-3 navbar-search" role="search" onSubmit={(e) => postSearch(e)}>
                <span className="material-symbols-outlined navbar-search-icon">search</span>
                <input className="form-control me-2" name='search' value={search} type="search" onChange={(e) => setSearch(e.target.value)} placeholder="Search news, topics, keywords..." aria-label="Search" />
                <button className="btn navbar-search-btn" type="submit">Search</button>
              </form>
            )}

            <div className="auth-buttons ms-auto">
              {isLoggedIn ? (
                <div className="dropdown">
                  <button className="btn user-chip dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <span className="user-avatar">{currentUser?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                    <span className="d-none d-lg-inline">{currentUser?.name}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li><span className="dropdown-item-text text-muted">{currentUser?.email}</span></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><button className="dropdown-item text-danger" onClick={handleLogout}>
                      <span className="material-symbols-outlined me-1" style={{ fontSize: '18px', verticalAlign: 'middle' }}>logout</span>
                      Logout
                    </button></li>
                  </ul>
                </div>
              ) : (
                <div className="d-flex gap-2">
                  <NavLink to="/login" className="btn btn-outline-nav">Sign In</NavLink>
                  <NavLink to="/signup" className="btn btn-solid-nav">Sign Up</NavLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <EditionBar />
    </>
  )
}
