// src/UserProfile.jsx
import PropTypes from 'prop-types';

// Sử dụng destructuring để lấy props: userData và theme (mặc định là 'light')
function UserProfile({ userData, theme = 'light' }) {
  return (
    // Sử dụng Fragment <>...</> và template string cho className
    <div className={`profile-card theme-${theme}`}>
      <h2>User Profile</h2>
      <p>Name: {userData.name}</p>
      <p>Email: {userData.email}</p>
      {/* Self-closing tag cho img */}
      <img 
        src={userData.avatarUrl} 
        alt={userData.name} 
        width={userData.imageSize} 
        height={userData.imageSize}
        className="profile-avatar"
      />
    </div>
  );
}

// Validate kiểu dữ liệu cho props
UserProfile.propTypes = {
  userData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string,
    avatarUrl: PropTypes.string,
    imageSize: PropTypes.number
  }),
  theme: PropTypes.string
};

export default UserProfile;