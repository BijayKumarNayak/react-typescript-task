// src/components/StudentForm.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { encryptData, decryptData } from '../utils/crypto';

// ... (interface and other code is the same)

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [student, setStudent] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    address: '',
    courseEnrolled: '',
    password: '',
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchStudent(id);
    }
  }, [id]);

  const fetchStudent = async (studentId: string) => {
    try {
      const response = await fetch(`http://localhost:5000/students/${studentId}`);
      const data = await response.json();
      if (data) {
        const decryptedStudent = {
          ...data,
          fullName: decryptData(data.fullName),
          email: decryptData(data.email),
          phoneNumber: decryptData(data.phoneNumber),
          dateOfBirth: decryptData(data.dateOfBirth),
          gender: decryptData(data.gender),
          address: decryptData(data.address),
          courseEnrolled: decryptData(data.courseEnrolled),
        };
        setStudent(decryptedStudent);
      }
    } catch (err) {
      console.error("Failed to fetch student for edit", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const encryptedStudent = {
        fullName: encryptData(student.fullName),
        email: encryptData(student.email),
        phoneNumber: encryptData(student.phoneNumber),
        dateOfBirth: encryptData(student.dateOfBirth),
        gender: encryptData(student.gender),
        address: encryptData(student.address),
        courseEnrolled: encryptData(student.courseEnrolled),
        password: encryptData(student.password!),
      };

      if (isEdit) {
        await fetch(`http://localhost:5000/students/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(encryptedStudent),
        });
        alert('Student updated successfully! ✅');
      } else {
        await fetch('http://localhost:5000/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(encryptedStudent),
        });
        alert('Student registered successfully! 🎉');
      }
      navigate('/students');
    } catch (err) {
      alert('Failed to save student data.');
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4"> {/* 👈 Add padding */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm sm:max-w-md md:max-w-xl"> {/* 👈 Make container responsive */}
        <h2 className="text-2xl font-bold text-center mb-6">{isEdit ? 'Edit Student' : 'Student Registration'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700">Full Name</label>
            <input type="text" name="fullName" value={student.fullName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <input type="email" name="email" value={student.email} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-gray-700">Phone Number</label>
            <input type="tel" name="phoneNumber" value={student.phoneNumber} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-gray-700">Date of Birth</label>
            <input type="date" name="dateOfBirth" value={student.dateOfBirth} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-gray-700">Gender</label>
            <select name="gender" value={student.gender} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700">Address</label>
            <input type="text" name="address" value={student.address} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-gray-700">Course Enrolled</label>
            <input type="text" name="courseEnrolled" value={student.courseEnrolled} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          {!isEdit && (
            <div>
              <label className="block text-gray-700">Password</label>
              <input type="password" name="password" value={student.password} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
          >
            {isEdit ? 'Update Student' : 'Register Student'}
          </button>
        </form>

        <p className="mt-4 text-center">
          Already registered?{' '}
          <Link to="/" className="text-blue-500 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default StudentForm;