import React from 'react';
import { Card, CardContent } from './Card';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';
import { Mail, Phone } from 'lucide-react';

interface ProfileCardProps {
  name: string;
  company: string;
  email: string;
  phone: string;
  status: string;
  avatar: string;
}

export function ProfileCard({ name, company, email, phone, status, avatar }: ProfileCardProps) {
  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <div className="h-32 bg-gradient-to-r from-primary-600 to-indigo-600"></div>
      <CardContent className="relative px-6 pb-6 pt-0 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-12 sm:-mt-16 gap-4">
          <div className="flex items-end space-x-5">
            <img 
              src={avatar} 
              alt={name} 
              className="h-24 w-24 sm:h-32 sm:w-32 rounded-full ring-4 ring-white bg-white object-cover"
            />
            <div className="pb-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 truncate">{name}</h1>
              <p className="text-sm sm:text-base font-semibold text-gray-500 mt-1">{company}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 pb-2">
            <StatusBadge status={status} className="px-3 py-1 text-sm mr-2" />
            <Button variant="outline" className="bg-white">
              <Mail className="w-4 h-4 sm:mr-2 text-gray-500" /> <span className="hidden sm:inline">Email</span>
            </Button>
            <Button variant="outline" className="bg-white">
              <Phone className="w-4 h-4 sm:mr-2 text-gray-500" /> <span className="hidden sm:inline">Call</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
