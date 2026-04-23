import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ViewMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/members');
        setMembers(response.data);
      } catch (err) {
        console.error('Error fetching members:', err);
        setError('Failed to load team members. Please ensure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading team members...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div>
      <h2 style={{ textAlign: 'center', color: 'var(--primary-color)' }}>Our Team Members</h2>
      
      {members.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <p>No members found in the database.</p>
          <Link to="/add" className="btn" style={{ marginTop: '15px' }}>Add First Member</Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map((member) => (
            <div key={member._id} className="member-card">
              <img 
                src={`http://localhost:5000/uploads/${member.profileImage}`} 
                alt={member.name} 
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'https://via.placeholder.com/250x250?text=No+Image'
                }}
              />
              <h3>{member.name}</h3>
              <p><strong>{member.role}</strong></p>
              <Link to={`/member/${member._id}`} className="btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMembers;
