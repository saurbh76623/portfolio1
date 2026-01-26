
import React from 'react';
import '../styles/Avatar.css';
import avatarImg from '../assets/avatar.jpg';


function Avatar() {
  return (
    <div className="avatar-container">
      <div className="avatar-wrapper">
        <div className="avatar-image">
          <img
            src={avatarImg}
            alt="Profile"
            className="avatar-photo"
            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
          />
        </div>
        <div className="avatar-glow"></div>
      </div>
    </div>
  );
}

export default Avatar;
