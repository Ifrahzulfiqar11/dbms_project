import React, { useState, useEffect } from 'react'; 
import { mockProperties } from '../../data/mockData';
import { Trash2, Check, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';

// change usestate to any if needed
export const ManageProperties: React.FC = () => {
  const [properties, setProperties] = useState(mockProperties);
  const [isLoading, setIsLoading] = useState(false);

  //add async and await to all functions and replace with API calls
  const handleDelete = async(id: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
        // future API call
        /*
        await fetch(`/api/properties/${id}`, { method: 'DELETE' });
        */
      setProperties(properties.filter((p) => p.id !== id));
    }
  };

    // const handleApprove = async (listingId: string) => {
    const handleApprove = async(id: string) => {
    // future API call
  //   setProperties((prev) =>
  //     prev.map((p) =>
  //       p.listing?.id === listingId
  //         ? { ...p, listing: { ...p.listing, status: 'approved' } }
  //         : p
  //     )
  //   );
  // };
    setProperties(
      properties.map((p) =>
        p.id === id ? { ...p, approved: true } : p
      )
    );
  };

  // const handleReject = async (listingId: string) => {
  const handleReject = async(id: string) => {
    if (window.confirm('Are you sure you want to reject this property?')) {
        // future API call
  //     setProperties((prev) =>
  //       prev.map((p) =>
  //         p.listing?.id === listingId
  //           ? { ...p, listing: { ...p.listing, status: 'rejected' } }
  //           : p
  //       )
  //     );
  //   }
  // };

      setProperties(properties.filter((p) => p.id !== id));
    }
  };

  // make useEffect to fetch properties from API
  useEffect(() => {
   const loadProperties = async () => {
     try {
       setIsLoading(true);
 
       //  API
       /*
       const res = await fetch('/api/properties');
       setProperties(await res.json());
       */
 
     } catch (err) {
       console.error(err);
     } finally {
       setIsLoading(false);
     }
  };
 
   loadProperties();
 }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Manage Properties</h1>
        <p className="text-gray-600">Review and manage all property listings</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-indigo-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <p className="text-white font-semibold text-lg">
                Total Properties: <span className="text-white font-semibold text-lg">{properties.length}</span>
              </p>
            </div>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-blue-50 border-b">
            <TableRow>
              <TableHead className="text-blue-700 font-semibold">Property</TableHead>
              <TableHead className="text-blue-700 font-semibold">Owner</TableHead>
              <TableHead className="text-blue-700 font-semibold">Type</TableHead>
              <TableHead className="text-blue-700 font-semibold">Price</TableHead>
              <TableHead className="text-blue-700 font-semibold">Status</TableHead>
              <TableHead className="text-blue-700 font-semibold">Approval</TableHead>
              <TableHead className="text-right text-blue-700 font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {properties.map((property) => (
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
                  <div>
                    <p className="text-gray-900">{property.ownerName}</p>  
                    <p className="text-gray-500 text-sm">{property.ownerEmail}</p>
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
                {/* TODO: After API integration, replace approved boolean}
                {/* LISTING STATUS */}
                {/* <TableCell>
                  {property.listing?.status === 'approved' && (
                    <span className="text-blue-600">Approved</span>
                  )}

                  {property.listing?.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(property.listing!.id)}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(property.listing!.id)}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}

                  {property.listing?.status === 'rejected' && (
                    <span className="text-red-500">Rejected</span>
                  )}
                </TableCell> */}
                  <TableCell>
                  {property.approved ? (
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">
                      Approved
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(property.id)}
                        className="h-8 bg-green-500 hover:bg-green-600 rounded-lg"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReject(property.id)}
                        className="h-8 hover:bg-red-50 text-red-600 border-red-200 rounded-lg"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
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
      </div>
    </div>
  );
};
