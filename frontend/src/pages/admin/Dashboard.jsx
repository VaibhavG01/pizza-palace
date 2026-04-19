import React from 'react';
import { Helmet } from 'react-helmet-async';

const Dashboard = () => {
  return (
    <div>
      <Helmet>
        <title>Admin Dashboard | Pizza Palace</title>
      </Helmet>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-dark-surface p-6 rounded-xl border border-gray-800">
          <h3 className="text-gray-400 text-sm mb-1">Total Bookings</h3>
          <p className="text-3xl font-bold text-white">42</p>
        </div>
        <div className="bg-dark-surface p-6 rounded-xl border border-gray-800">
          <h3 className="text-gray-400 text-sm mb-1">Menu Items</h3>
          <p className="text-3xl font-bold text-white">28</p>
        </div>
        <div className="bg-dark-surface p-6 rounded-xl border border-gray-800">
          <h3 className="text-gray-400 text-sm mb-1">New Reviews</h3>
          <p className="text-3xl font-bold text-white">5</p>
        </div>
        <div className="bg-dark-surface p-6 rounded-xl border border-gray-800">
          <h3 className="text-gray-400 text-sm mb-1">Messages</h3>
          <p className="text-3xl font-bold text-white">12</p>
        </div>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 p-6 min-h-[400px]">
        <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
        <div className="text-gray-400">
          Analytics & Recent bookings will populate here once integrated.
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
