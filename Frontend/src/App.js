import { Navigate } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import PrivateRoute from './components/Layout/PrivateRoute';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import AddVisitor from './components/Visitors/AddVisitors';
import VisitorList from './components/Visitors/VisitorList';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/visitors" 
              element={
                <PrivateRoute>
                  <div className="space-y-8">
                    <AddVisitor />
                    <VisitorList />
                  </div>
                </PrivateRoute>
              } 
            />
            <Route path="/" element={<Navigate to="/visitors" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;