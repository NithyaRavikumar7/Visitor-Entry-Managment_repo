import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth.service';

export default function Navbar() {
  const navigate = useNavigate();
  const currentUser = AuthService.getCurrentUser();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">
            <Link to="/">Visitor Management</Link>
          </div>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <span>Welcome, {currentUser.username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-700 px-3 py-1 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:underline">Login</Link>
                <Link to="/signup" className="hover:underline">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}