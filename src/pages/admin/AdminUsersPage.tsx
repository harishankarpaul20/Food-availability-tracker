import React, { useState } from 'react';
import { userService } from '../../services/userService';
import { User, UserRole } from '../../types';
import { UserFormModal } from '../../components/admin/UserFormModal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';
import { useNotification } from '../../context/NotificationContext';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  Shield,
  ChefHat,
  Bike,
  UserCheck,
} from 'lucide-react';

export const AdminUsersPage: React.FC = () => {
  const { showToast } = useNotification();

  const [users, setUsers] = useState<User[]>(userService.getUsers());
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const refreshUsers = () => {
    setUsers(userService.getUsers());
  };

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (
      search.trim() &&
      !u.name.toLowerCase().includes(search.toLowerCase()) &&
      !u.email.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'HOTEL_ADMIN':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] border border-indigo-200 dark:border-indigo-800 flex items-center gap-1 w-max">
            <Shield className="w-3 h-3" /> Admin
          </span>
        );
      case 'KITCHEN_STAFF':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 font-bold text-[10px] border border-orange-200 dark:border-orange-800 flex items-center gap-1 w-max">
            <ChefHat className="w-3 h-3" /> Kitchen Staff
          </span>
        );
      case 'DELIVERY_STAFF':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-[10px] border border-purple-200 dark:border-purple-800 flex items-center gap-1 w-max">
            <Bike className="w-3 h-3" /> Room Runner
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800 flex items-center gap-1 w-max">
            <UserCheck className="w-3 h-3" /> Guest
          </span>
        );
    }
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      userService.deleteUser(userToDelete.id);
      showToast('User Deleted', `Removed account for ${userToDelete.name}.`, 'SUCCESS');
      setUserToDelete(null);
      refreshUsers();
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Hotel Users & Staff Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage access privileges for chefs, room delivery runners, administrators, and guests.
          </p>
        </div>

        <button
          onClick={() => {
            setUserToEdit(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Account</span>
        </button>
      </div>

      {/* FILTER ROW */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search staff or guest by name, email..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="w-full md:w-56 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Roles ({users.length})</option>
          <option value="GUEST">Hotel Guests</option>
          <option value="KITCHEN_STAFF">Kitchen Staff & Chefs</option>
          <option value="DELIVERY_STAFF">Delivery Runners</option>
          <option value="HOTEL_ADMIN">Hotel Administrators</option>
        </select>
      </div>

      {/* USERS TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">User Details</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Contact Info</th>
                <th className="py-3 px-4">Room (if Guest)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900 dark:text-white">{user.name}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{user.id}</p>
                  </td>

                  <td className="py-3 px-4">{getRoleBadge(user.role)}</td>

                  <td className="py-3 px-4">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{user.email}</p>
                    <p className="text-[11px] text-slate-400">{user.phone}</p>
                  </td>

                  <td className="py-3 px-4 font-mono font-bold text-slate-700 dark:text-slate-300">
                    {user.roomNumber ? `Room ${user.roomNumber}` : '—'}
                  </td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        user.status === 'ACTIVE'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setUserToEdit(user);
                          setIsFormOpen(true);
                        }}
                        className="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg"
                        title="Edit User"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setUserToDelete(user)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Delete User"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <UserFormModal
        userToEdit={userToEdit}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setUserToEdit(null);
        }}
        onSaved={refreshUsers}
      />

      <ConfirmationModal
        isOpen={!!userToDelete}
        title="Delete User Account"
        message={`Are you sure you want to remove account for "${userToDelete?.name}"?`}
        confirmLabel="Delete User"
        isDestructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setUserToDelete(null)}
      />
    </div>
  );
};
