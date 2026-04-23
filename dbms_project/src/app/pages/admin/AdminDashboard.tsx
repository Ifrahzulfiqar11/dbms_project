import React, { useState, useEffect } from 'react';
import { mockProperties, mockUsers, mockTransactions } from '../../data/mockData';
import { Users, Building2, DollarSign, TrendingUp } from 'lucide-react';


export const AdminDashboard: React.FC = () => {
  // change state to empty after API integration
  const [users, setUsers] = useState(mockUsers);
  const [properties, setProperties] = useState(mockProperties);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [isLoading, setIsLoading] = useState(false);

// add useEffect hook
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setIsLoading(true);

        //API integration
        /*
        const [u, p, t] = await Promise.all([
          fetch('/api/users'),
          fetch('/api/properties'),
          fetch('/api/transactions'),
        ]);

        setUsers(await u.json());
        setProperties(await p.json());
        setTransactions(await t.json());
        */

      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const totalUsers = users.length;
  const totalProperties = properties.length;
  const totalTransactions = transactions.length;

  const totalRevenue = transactions.reduce(
    (sum, t) => sum + t.amount,
    0
  );

  // Not needed after API Integration
  const recentActivities = [
    {
      id: 1,
      type: 'user',
      message: 'New user registered: Jessica Williams',
      date: '2026-04-14',
    },
    {
      id: 2,
      type: 'property',
      message: 'New property listed: Contemporary Suburban House',
      date: '2026-04-12',
    },
    {
      id: 3,
      type: 'transaction',
      message: 'Property sold: Cozy Studio Condo - $280,000',
      date: '2026-03-30',
    },
    {
      id: 4,
      type: 'property',
      message: 'Property listed: Elegant Victorian Home',
      date: '2026-04-10',
    },
  ];

  if (isLoading) {
    return (
      <div className="p-8 text-gray-600">
        Loading dashboard...
      </div>
    );
  }
  
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of your real estate platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-gray-900 mb-1">{totalUsers}</p>
          <p className="text-gray-600 text-sm">Total Users</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-gray-900 mb-1">{totalProperties}</p>
          <p className="text-gray-600 text-sm">Total Properties</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-900 mb-1">{totalTransactions}</p>
          <p className="text-gray-600 text-sm">Total Transactions</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-gray-900 mb-1">${(totalRevenue / 1000000).toFixed(1)}M</p>
          <p className="text-gray-600 text-sm">Total Revenue</p>
        </div>
      </div>

      {/*Implement Recent Activity here by either taking recent two entries from each transaction,users and property table and display them as we dont
      have audit log table*/}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-indigo-600">
          <h2 className="text-white font-semibold text-lg">Recent Activity</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'user'
                        ? 'bg-blue-100'
                        : activity.type === 'property'
                        ? 'bg-purple-100'
                        : 'bg-green-100'
                    }`}
                  >
                    {activity.type === 'user' ? (
                      <Users className="w-5 h-5 text-blue-600" />
                    ) : activity.type === 'property' ? (
                      <Building2 className="w-5 h-5 text-purple-600" />
                    ) : (
                      <DollarSign className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-gray-900">{activity.message}</p>
                    <p className="text-gray-500 text-sm">
                      {new Date(activity.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
