import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { mockProperties } from '../data/mockData';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export const AddEditProperty: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    type: 'House' as 'House' | 'Apartment' | 'Villa' | 'Condo',
    size: '',
    price: '',
    location: '',
    city: '',
    status: 'Available' as 'Available' | 'Sold',
    
  });

  useEffect(() => {
    if (isEditing) {
      const property = mockProperties.find((p) => p.id === id);
      if (property) {
        setFormData({
          title: property.title,
          type: property.type,
          size: property.size,
          price: property.price.toString(),
          location: property.location,
          city: property.city,
          status: property.status,
         
        });
      }
    }
  }, [id, isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would make an API call
    console.log('Saving property:', formData);
    navigate('/my-listings');
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-8">
      <Button
        variant="ghost"
        onClick={() => navigate('/my-listings')}
        className="mb-6 hover:bg-gray-100 rounded-lg"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to My Listings
      </Button>

      <div className="max-w-3xl">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">{isEditing ? 'Edit Property' : 'Add New Property'}</h1>
          <p className="text-gray-600">
            {isEditing ? 'Update your property details' : 'List a new property for sale'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="title" className="text-gray-700 mb-2 block">
                Property Title *
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="e.g., Modern Downtown Apartment"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="h-11 rounded-lg"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="type" className="text-gray-700 mb-2 block">
                  Property Type *
                </Label>
                <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                  <SelectTrigger className="h-11 rounded-lg">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="Villa">Villa</SelectItem>
                    <SelectItem value="Condo">Condo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="size" className="text-gray-700 mb-2 block">
                  Size *
                </Label>
                <Input
                  id="size"
                  type="text"
                  placeholder="e.g., 1200 sq ft"
                  value={formData.size}
                  onChange={(e) => handleChange('size', e.target.value)}
                  className="h-11 rounded-lg"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="price" className="text-gray-700 mb-2 block">
                Price (USD) *
              </Label>
              <Input
                id="price"
                type="number"
                placeholder="e.g., 450000"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                className="h-11 rounded-lg"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="location" className="text-gray-700 mb-2 block">
                  Location/Area *
                </Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="e.g., Downtown District"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="h-11 rounded-lg"
                  required
                />
              </div>

              <div>
                <Label htmlFor="city" className="text-gray-700 mb-2 block">
                  City *
                </Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="e.g., New York"
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className="h-11 rounded-lg"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="status" className="text-gray-700 mb-2 block">
                Status *
              </Label>
              <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
                <SelectTrigger className="h-11 rounded-lg">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>


            <div className="flex gap-4 pt-4">
              <Button type="submit" className="flex-1 h-11 bg-blue-500 hover:bg-blue-600 rounded-lg">
                {isEditing ? 'Update Property' : 'Add Property'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/my-listings')}
                className="h-11 rounded-lg"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};