import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Student Help</h1>
          <div className="flex gap-4">
            <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium">
              Login
            </Link>
            <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-white">
        <h2 className="text-5xl font-bold mb-4">Connect with Expert Tutors</h2>
        <p className="text-xl mb-8">Get help with homework, assignments, tutoring, and exam prep</p>
        
        <div className="flex gap-4 justify-center mb-12">
          <Link
            to="/register"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Get Started as Student
          </Link>
          <Link
            to="/register"
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition"
          >
            Become a Tutor
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-6">
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="text-xl font-bold mb-2">Expert Tutors</h3>
            <p>Connect with verified tutors in all subjects</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-6">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Fair Pricing</h3>
            <p>Set your budget and find tutors within it</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-6">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-bold mb-2">Rated & Reviewed</h3>
            <p>See ratings and reviews from real students</p>
          </div>
        </div>
      </div>

      <footer className="bg-black bg-opacity-50 text-white text-center py-4 mt-16">
        <p>&copy; 2024 Student Help. All rights reserved.</p>
      </footer>
    </div>
  );
}