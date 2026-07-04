import React from 'react';
import { Eye, Edit, Trash2 } from 'lucide-react';

export function ActionButtons({ onView, onEdit, onDelete }: { onView?: () => void, onEdit?: () => void, onDelete?: () => void }) {
  return (
    <div className="flex items-center space-x-2">
      {onView && (
        <button onClick={onView} className="text-gray-400 hover:text-primary-600 transition-colors p-1 rounded hover:bg-primary-50" title="View">
          <Eye className="h-4 w-4" />
        </button>
      )}
      {onEdit && (
        <button onClick={onEdit} className="text-gray-400 hover:text-amber-600 transition-colors p-1 rounded hover:bg-amber-50" title="Edit">
          <Edit className="h-4 w-4" />
        </button>
      )}
      {onDelete && (
        <button onClick={onDelete} className="text-gray-400 hover:text-red-600 transition-colors p-1 rounded hover:bg-red-50" title="Delete">
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
