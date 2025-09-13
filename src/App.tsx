// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

const App = () => {
  return (
    <Router>
      <nav className="bg-blue-500 p-4 text-white">
        <div className="container mx-auto flex justify-between">
          <Link to="/" className="text-xl font-bold">React CRUD App</Link>
          <div>
            <Link to="/register" className="mr-4 hover:underline">Register Student</Link>
            <Link to="/students" className="hover:underline">Student List</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
        <Route path="/students" element={<StudentList />} />
      </Routes>
    </Router>
  );
};

export default App;