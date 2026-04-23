import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <h2>Welcome to the Student Team Management System</h2>
      <p>
        This application allows you to easily manage your team members. 
        You can add new members with their professional photos, view the entire team directory, 
        and check individual member details.
      </p>
      
      <div className="action-buttons">
        <Link to="/add" className="btn">Add New Member</Link>
        <Link to="/members" className="btn" style={{backgroundColor: '#10b981'}}>View All Members</Link>
      </div>
    </div>
  );
};

export default Home;
