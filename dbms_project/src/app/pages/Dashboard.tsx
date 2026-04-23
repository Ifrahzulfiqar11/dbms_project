import React, { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { mockProperties } from '../data/mockData';
import { Search, MapPin, DollarSign, Home } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Show only approved properties
  const featuredProperties = mockProperties.filter((p) => p.approved).slice(0, 6);

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Discover your dream property from our latest listings</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by location, property type, or price..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-lg"
            />
          </div>
          <Link to="/search">
            <Button className="h-12 px-6 bg-blue-500 hover:bg-blue-600 rounded-lg">
              Search Properties
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-blue-600 text-sm">Available</span>
          </div>
          <p className="text-gray-900 mb-1">{mockProperties.filter((p) => p.status === 'Available' && p.approved).length}</p>
          <p className="text-gray-600 text-sm">Properties for Sale</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <span className="text-green-600 text-sm">Locations</span>
          </div>
          <p className="text-gray-900 mb-1">{new Set(mockProperties.map((p) => p.city)).size}</p>
          <p className="text-gray-600 text-sm">Cities Available</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="text-purple-600 text-sm">Average</span>
          </div>
          <p className="text-gray-900 mb-1">
            ${Math.round(mockProperties.reduce((sum, p) => sum + p.price, 0) / mockProperties.length / 1000)}K
          </p>
          <p className="text-gray-600 text-sm">Average Price</p>
        </div>
      </div>

      {/* Featured Properties */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-900">Featured Properties</h2>
          <Link to="/search" className="text-blue-500 hover:text-blue-600 text-sm">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((property) => (
            <Link
              key={property.id}
              to={`/property/${property.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm">
                  <span className={property.status === 'Available' ? 'text-green-600' : 'text-gray-600'}>
                    {property.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-gray-900 mb-2 group-hover:text-blue-500 transition-colors">
                  {property.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-600">${property.price.toLocaleString()}</p>
                    <p className="text-gray-500 text-sm">{property.size}</p>
                  </div>
                  <div className="text-gray-700 text-sm bg-gray-100 px-3 py-1 rounded-lg">
                    {property.type}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
