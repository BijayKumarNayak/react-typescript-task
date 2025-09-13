// src/components/StudentList.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { decryptData } from '../utils/crypto';

interface Student {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  courseEnrolled: string;
}

const StudentList = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/students');
      const encryptedStudents = await response.json();
      const decryptedStudents = encryptedStudents.map((s: any) => ({
        id: s.id,
        fullName: decryptData(s.fullName),
        email: decryptData(s.email),
        phoneNumber: decryptData(s.phoneNumber),
        dateOfBirth: decryptData(s.dateOfBirth),
        gender: decryptData(s.gender),
        address: decryptData(s.address),
        courseEnrolled: decryptData(s.courseEnrolled),
      }));
      setStudents(decryptedStudents);
    } catch (err) {
      console.error('Failed to fetch students:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this student? 🗑️')) {
      try {
        await fetch(`http://localhost:5000/students/${id}`, {
          method: 'DELETE',
        });
        fetchStudents(); // Refresh the list
        alert('Student deleted successfully!');
      } catch (err) {
        alert('Failed to delete student.');
        console.error(err);
      }
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center mb-6">Student List</h2>
      <div className="flex justify-end mb-4">
        <button
          onClick={() => navigate('/register')}
          className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
        >
          Add New Student
        </button>
      </div>
      <div className="overflow-x-auto"> {/* 👈 Make the table container horizontally scrollable */}
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Full Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Phone</th>
              <th className="py-3 px-6 text-left">Course</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {students.map((student) => (
              <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left whitespace-nowrap">{student.fullName}</td>
                <td className="py-3 px-6 text-left">{student.email}</td>
                <td className="py-3 px-6 text-left">{student.phoneNumber}</td>
                <td className="py-3 px-6 text-left">{student.courseEnrolled}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center space-x-2">
                    <button
                      onClick={() => navigate(`/edit/${student.id}`)}
                      className="bg-yellow-500 text-white py-1 px-3 rounded-lg hover:bg-yellow-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="bg-red-500 text-white py-1 px-3 rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;