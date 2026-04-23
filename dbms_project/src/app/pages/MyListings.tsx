import React, { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { mockProperties } from '../data/mockData';
import { Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

export const MyListings: React.FC = () => {
  const { user } = useAuth();
  
  // Filter properties for current user (using mock data, in real app would filter by user.id)
  const [userProperties, setUserProperties] = useState(
    mockProperties.filter((p) => p.ownerId === '2') // Mock user's properties
  );

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setUserProperties(userProperties.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">My Listings</h1>
          <p className="text-gray-600">Manage your property listings</p>
        </div>
        <Link to="/add-property">
          <Button className="bg-blue-500 hover:bg-blue-600 rounded-lg">
            Add New Property
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {userProperties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">You haven't added any properties yet</p>
            <Link to="/add-property">
              <Button className="bg-blue-500 hover:bg-blue-600 rounded-lg">
                Add Your First Property
              </Button>
            </Link>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Listing Status</TableHead>
                <TableHead>Listing Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userProperties.map((property) => (
                <TableRow key={property.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-gray-900">{property.title}</p>
                        <p className="text-gray-500 text-sm">{property.location}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                      {property.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-900">
                    ${property.price.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-sm ${
                        property.status === 'Available'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {property.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-sm ${
                        property.approved
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {property.approved ? 'Approved' : 'Pending'}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm">
                    {new Date(property.dateAdded).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/property/${property.id}`}>
                        <Button variant="ghost" size="sm" className="hover:bg-gray-100 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link to={`/edit-property/${property.id}`}>
                        <Button variant="ghost" size="sm" className="hover:bg-blue-50 text-blue-600 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(property.id)}
                        className="hover:bg-red-50 text-red-600 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};