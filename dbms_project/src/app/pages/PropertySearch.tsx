import React, { useState } from 'react';
import { Link } from 'react-router';
import { mockProperties } from '../data/mockData';
import { MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';

export const PropertySearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  const cities = ['all', ...Array.from(new Set(mockProperties.map((p) => p.city)))];
  const types = ['all', 'House', 'Apartment', 'Villa', 'Condo'];

  const filteredProperties = mockProperties.filter((property) => {
    if (!property.approved) return false;

    const matchesSearch =
      searchQuery === '' ||
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = cityFilter === 'all' || property.city === cityFilter;
    const matchesType = typeFilter === 'all' || property.type === typeFilter;

    let matchesPrice = true;
    if (priceFilter === 'under300k') {
      matchesPrice = property.price < 300000;
    } else if (priceFilter === '300k-600k') {
      matchesPrice = property.price >= 300000 && property.price < 600000;
    } else if (priceFilter === '600k-1m') {
      matchesPrice = property.price >= 600000 && property.price < 1000000;
    } else if (priceFilter === 'over1m') {
      matchesPrice = property.price >= 1000000;
    }

    return matchesSearch && matchesCity && matchesType && matchesPrice;
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Search Properties</h1>
        <p className="text-gray-600">Find your perfect home from our extensive listings</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          <h3 className="text-gray-900">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm text-gray-700 mb-2 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search properties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-700 mb-2 block">City</label>
            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger className="h-10 rounded-lg">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city === 'all' ? 'All Cities' : city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-700 mb-2 block">Property Type</label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-10 rounded-lg">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-700 mb-2 block">Price Range</label>
            <Select value={priceFilter} onValueChange={setPriceFilter}>
              <SelectTrigger className="h-10 rounded-lg">
                <SelectValue placeholder="Select price range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under300k">Under $300K</SelectItem>
                <SelectItem value="300k-600k">$300K - $600K</SelectItem>
                <SelectItem value="600k-1m">$600K - $1M</SelectItem>
                <SelectItem value="over1m">Over $1M</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">
          Found <span className="text-gray-900">{filteredProperties.length}</span> properties
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm">
                <span className={property.status === 'Available' ? 'text-green-600' : 'text-gray-600'}>
                  {property.status}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 bg-gray-900/80 backdrop-blur-sm px-3 py-1 rounded-lg text-white text-sm">
                {property.type}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-gray-900 mb-2">{property.title}</h3>
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                <MapPin className="w-4 h-4" />
                <span>{property.location}, {property.city}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-blue-600">${property.price.toLocaleString()}</p>
                  <p className="text-gray-500 text-sm">{property.size}</p>
                </div>
              </div>
              <Link to={`/property/${property.id}`}>
                <Button className="w-full h-10 bg-blue-500 hover:bg-blue-600 rounded-lg">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No properties found matching your criteria</p>
        </div>
      )}
    </div>
  );
};