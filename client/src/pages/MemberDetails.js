import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const MemberDetails = () => {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMemberDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/members/${id}`);
        setMember(response.data);
      } catch (err) {
        console.error('Error fetching member details:', err);
        setError('Failed to load member details. They may have been removed or the server is down.');
      } finally {
        setLoading(false);
      }
    };

    fetchMemberDetails();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading member details...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>;
  if (!member) return <div style={{ textAlign: 'center' }}>Member not found.</div>;

  return (
    <div className="details-container">
      <Link to="/members" style={{ alignSelf: 'flex-start', marginBottom: '20px', textDecoration: 'none', color: 'var(--primary-color)', fontWeight: 'bold' }}>
        &larr; Back to Members
      </Link>
      
      <img 
        src={`http://localhost:5000/uploads/${member.profileImage}`} 
        alt={member.name} 
        className="details-image"
        onError={(e) => {
          e.target.onerror = null; 
          e.target.src = 'https://via.placeholder.com/250x250?text=No+Image'
        }}
      />
      
      <h2 style={{ fontSize: '2.2rem', marginBottom: '10px', color: 'var(--primary-color)' }}>{member.name}</h2>
      
      <div className="details-info">
        <p><strong>Role:</strong> {member.role}</p>
        <p><strong>Email:</strong> <a href={`mailto:${member.email}`}>{member.email}</a></p>
        {member.contact && <p><strong>Contact:</strong> {member.contact}</p>}
        {member.additionalDetails && (
          <div style={{ marginTop: '20px' }}>
            <strong>Bio / Details:</strong>
            <p style={{ borderBottom: 'none', marginTop: '10px', lineHeight: '1.6' }}>
              {member.additionalDetails}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberDetails;
