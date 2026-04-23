import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddMember = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    contact: '',
    additionalDetails: ''
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.role || !formData.email || !image) {
      setError('Name, Role, Email, and Profile Image are required fields.');
      return;
    }

    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('name', formData.name);
    data.append('role', formData.role);
    data.append('email', formData.email);
    data.append('contact', formData.contact);
    data.append('additionalDetails', formData.additionalDetails);
    data.append('image', image);

    try {
      await axios.post('http://localhost:5000/api/members', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      navigate('/members');
    } catch (err) {
      console.error('Error adding member:', err);
      setError(err.response?.data?.message || 'Something went wrong while adding the member.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center', color: 'var(--primary-color)' }}>Add New Team Member</h2>
      
      {error && (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '10px', borderRadius: '4px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="John Doe"
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role / Position *</label>
          <input 
            type="text" 
            id="role" 
            name="role" 
            value={formData.role} 
            onChange={handleChange} 
            placeholder="e.g. Frontend Developer"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="john@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact Number</label>
          <input 
            type="text" 
            id="contact" 
            name="contact" 
            value={formData.contact} 
            onChange={handleChange} 
            placeholder="+1 234 567 8900"
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Profile Image *</label>
          <input 
            type="file" 
            id="image" 
            name="image" 
            accept="image/*" 
            onChange={handleImageChange} 
          />
        </div>

        <div className="form-group">
          <label htmlFor="additionalDetails">Additional Details / Bio</label>
          <textarea 
            id="additionalDetails" 
            name="additionalDetails" 
            value={formData.additionalDetails} 
            onChange={handleChange} 
            rows="4"
            placeholder="Short bio or any other details..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="btn" 
          style={{ width: '100%' }} 
          disabled={loading}
        >
          {loading ? 'Adding Member...' : 'Submit Member Info'}
        </button>
      </form>
    </div>
  );
};

export default AddMember;
