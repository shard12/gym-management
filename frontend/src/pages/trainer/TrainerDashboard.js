import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, ClipboardList, Bell } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import TrainerHome from './TrainerHome';
import TrainerMembers from './TrainerMembers';
import TrainerAttendance from './TrainerAttendance';
import MemberNotifications from '../member/MemberNotifications';

const navItems = [
  { path: '/trainer', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/trainer/members', label: 'My Members', icon: Users },
  { path: '/trainer/attendance', label: 'Attendance', icon: ClipboardList },
  { path: '/trainer/notifications', label: 'Notifications', icon: Bell },
];

const TrainerDashboard = () => (
  <div className="flex min-h-screen bg-slate-950">
    <Sidebar navItems={navItems} role="trainer" />
    <main className="flex-1 lg:pl-64">
      <div className="pt-14 lg:pt-0 min-h-screen">
        <Routes>
          <Route path="/" element={<TrainerHome />} />
          <Route path="/members" element={<TrainerMembers />} />
          <Route path="/attendance" element={<TrainerAttendance />} />
          <Route path="/notifications" element={<MemberNotifications />} />
          <Route path="*" element={<Navigate to="/trainer" />} />
        </Routes>
      </div>
    </main>
  </div>
);

export default TrainerDashboard;
