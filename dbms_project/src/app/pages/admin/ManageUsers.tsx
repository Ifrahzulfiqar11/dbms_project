import React, { useState,useEffect } from 'react'; 
import { mockUsers } from '../../data/mockData';
import { Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';


// Replace with GET/users API,change state to any if needed
export const ManageUsers: React.FC = () => {
  const [users, setUsers] = useState(mockUsers);
  const [isLoading, setIsLoading] = useState(false);

  // get from the api
  useEffect(() => {
   const loadUsers = async () => {
     try {
       setIsLoading(true);
 
       /*
       const res = await fetch('/api/users');
       setUsers(await res.json());
       */
 
     } catch (err) {
       console.error(err);
     } finally {
       setIsLoading(false);
     }
   };
 
   loadUsers();
 }, []);


  const handleDelete = async(id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      /*
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      */
      setUsers(users.filter((u) => u.id !== id));
    }
  };


  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Manage Users</h1>
        <p className="text-gray-600">View and manage all registered users</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-indigo-600">
          <div className="flex items-center justify-between">
            <p className="text-white font-semibold text-lg">Total Users: <span className="text-white font-semibold text-lg">{users.length}</span></p>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-blue-50 border-b">
            <TableRow>
              <TableHead className="text-blue-700 font-semibold">Name</TableHead>
              <TableHead className="text-blue-700 font-semibold">Email</TableHead>
              <TableHead className="text-blue-700 font-semibold">Contact</TableHead>
              <TableHead className="text-blue-700 font-semibold">Role</TableHead>
              <TableHead className="text-right text-blue-700 font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (  //validate mappings
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                      <span className="text-gray-700">
                        {user.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-gray-900">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">{user.email}</TableCell>
                <TableCell className="text-gray-600">{user.contact}</TableCell>
                <TableCell>
                  <span
                    className={`inline-block px-3 py-1 rounded-lg text-sm ${
                      user.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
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
