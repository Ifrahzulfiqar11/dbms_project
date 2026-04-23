import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { mockProperties } from '../data/mockData';
import { MapPin, Home, Maximize, DollarSign, User, Mail, Phone, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-gray-500">Property not found</p>
          <Button onClick={() => navigate('/search')} className="mt-4">
            Back to Search
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6 hover:bg-gray-100 rounded-lg"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="h-96 overflow-hidden">
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-gray-900 mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span>{property.location}, {property.city}</span>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-lg ${
                property.status === 'Available'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {property.status}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Price</p>
                  <p className="text-gray-900">${property.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Home className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Type</p>
                  <p className="text-gray-900">{property.type}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Maximize className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Size</p>
                  <p className="text-gray-900">{property.size}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="text-gray-900">{property.city}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-gray-900 mb-3">Feedback</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
            <h3 className="text-gray-900 mb-6">Owner Information</h3>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Owner</p>
                  <p className="text-gray-900">{property.ownerName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-gray-900 text-sm">{property.ownerEmail}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Phone</p>
                  <p className="text-gray-900">{property.ownerContact}</p>
                </div>
              </div>
            </div>

<Button 
  className="w-full h-11 bg-blue-500 hover:bg-blue-600 rounded-lg"
  onClick={() => alert(`Interest sent to ${property.ownerName}! they will contact you soon.`)}
>
  Contact Owner
</Button>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex justify-between">
                  <span>Listed on:</span>
                  <span className="text-gray-900">{new Date(property.dateAdded).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Property ID:</span>
                  <span className="text-gray-900">#{property.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
