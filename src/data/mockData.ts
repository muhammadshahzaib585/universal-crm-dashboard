import { 
  LayoutDashboard, 
  Users, 
  Target, 
  UserSquare2, 
  CheckSquare, 
  Video, 
  Calendar, 
  BarChart3, 
  Bell, 
  Settings 
} from 'lucide-react';

export const currentUser = {
  name: 'Alex Morgan',
  email: 'alex.morgan@softgrid.io',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  role: 'Sales Director'
};

export const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Customers', href: '/dashboard/customers', icon: Users },
  { name: 'Leads', href: '/dashboard/leads', icon: Target },
  { name: 'Employees', href: '/dashboard/employees', icon: UserSquare2 },
  { name: 'Tasks', href: '/dashboard/tasks', icon: CheckSquare },
  { name: 'Meetings', href: '/dashboard/meetings', icon: Video },
  { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
  { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
  { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export const mockNotifications = [
  { id: 1, title: 'New lead assigned', description: 'Sarah Jenkins from Acme Corp', time: '5 min ago', read: false },
  { id: 2, title: 'Meeting starting soon', description: 'Q3 Review with the team', time: '15 min ago', read: false },
  { id: 3, title: 'Task completed', description: 'Update client presentation', time: '2 hours ago', read: true },
];

export const mockStats = [
  { title: 'Total Customers', value: '2,845', trend: '+12.5%', trendUp: true },
  { title: 'Active Leads', value: '1,432', trend: '+5.2%', trendUp: true },
  { title: 'Employees', value: '148', trend: '0%', trendUp: null },
  { title: 'Pending Tasks', value: '38', trend: '-2.4%', trendUp: false },
];

export const mockRevenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
  { name: 'Jul', revenue: 7500 },
];

export const mockActivityTimeline = [
  { id: 1, type: 'deal', title: 'Deal Closed', description: 'Acme Corp enterprise license', user: 'Alex Morgan', time: '10:30 AM', date: 'Today' },
  { id: 2, type: 'meeting', title: 'Meeting Scheduled', description: 'Product demo with TechFlow', user: 'Sarah Jenkins', time: '09:15 AM', date: 'Today' },
  { id: 3, type: 'lead', title: 'Lead Updated', description: 'Status changed to "Negotiation"', user: 'Mike Ross', time: 'Yesterday', date: 'Aug 24' },
  { id: 4, type: 'task', title: 'Task Completed', description: 'Draft Q4 marketing plan', user: 'Alex Morgan', time: 'Yesterday', date: 'Aug 24' },
];


export const mockCustomers = [
  {
    "id": 1,
    "name": "Charles Wilson",
    "company": "Globex",
    "email": "charles.wilson@example.com",
    "phone": "(555) 928-4038",
    "industry": "Healthcare",
    "status": "Inactive",
    "assignedRep": "Jessica Pearson",
    "lastContact": "2026-06-29",
    "avatar": "https://ui-avatars.com/api/?name=Charles+Wilson&background=random"
  },
  {
    "id": 2,
    "name": "Sophia Thomas",
    "company": "Weyland-Yutani",
    "email": "sophia.thomas@example.com",
    "phone": "(555) 590-2272",
    "industry": "Consulting",
    "status": "Churned",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-21",
    "avatar": "https://ui-avatars.com/api/?name=Sophia+Thomas&background=random"
  },
  {
    "id": 3,
    "name": "Emma Williams",
    "company": "Weyland-Yutani",
    "email": "emma.williams@example.com",
    "phone": "(555) 166-7093",
    "industry": "Retail",
    "status": "Churned",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-05",
    "avatar": "https://ui-avatars.com/api/?name=Emma+Williams&background=random"
  },
  {
    "id": 4,
    "name": "Harper Jackson",
    "company": "Acme Corp",
    "email": "harper.jackson@example.com",
    "phone": "(555) 729-2573",
    "industry": "Energy",
    "status": "Churned",
    "assignedRep": "Alex Morgan",
    "lastContact": "2026-06-23",
    "avatar": "https://ui-avatars.com/api/?name=Harper+Jackson&background=random"
  },
  {
    "id": 5,
    "name": "Joseph Gonzalez",
    "company": "Dunder Mifflin",
    "email": "joseph.gonzalez@example.com",
    "phone": "(555) 932-3035",
    "industry": "Finance",
    "status": "Churned",
    "assignedRep": "Jessica Pearson",
    "lastContact": "2026-06-07",
    "avatar": "https://ui-avatars.com/api/?name=Joseph+Gonzalez&background=random"
  },
  {
    "id": 6,
    "name": "Evelyn Moore",
    "company": "Wayne Ent.",
    "email": "evelyn.moore@example.com",
    "phone": "(555) 251-8643",
    "industry": "Technology",
    "status": "Inactive",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-06",
    "avatar": "https://ui-avatars.com/api/?name=Evelyn+Moore&background=random"
  },
  {
    "id": 7,
    "name": "Joseph Martin",
    "company": "Tyrell Corp",
    "email": "joseph.martin@example.com",
    "phone": "(555) 314-9359",
    "industry": "Finance",
    "status": "Active",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-03",
    "avatar": "https://ui-avatars.com/api/?name=Joseph+Martin&background=random"
  },
  {
    "id": 8,
    "name": "Daniel Martinez",
    "company": "Weyland-Yutani",
    "email": "daniel.martinez@example.com",
    "phone": "(555) 442-8171",
    "industry": "Consulting",
    "status": "Active",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-15",
    "avatar": "https://ui-avatars.com/api/?name=Daniel+Martinez&background=random"
  },
  {
    "id": 9,
    "name": "Emma Martin",
    "company": "Massive Dynamic",
    "email": "emma.martin@example.com",
    "phone": "(555) 116-1890",
    "industry": "Retail",
    "status": "Inactive",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-12",
    "avatar": "https://ui-avatars.com/api/?name=Emma+Martin&background=random"
  },
  {
    "id": 10,
    "name": "Robert Williams",
    "company": "Acme Corp",
    "email": "robert.williams@example.com",
    "phone": "(555) 651-4772",
    "industry": "Finance",
    "status": "Inactive",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-17",
    "avatar": "https://ui-avatars.com/api/?name=Robert+Williams&background=random"
  },
  {
    "id": 11,
    "name": "Daniel Hernandez",
    "company": "Cyberdyne",
    "email": "daniel.hernandez@example.com",
    "phone": "(555) 721-4101",
    "industry": "Education",
    "status": "Inactive",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-10",
    "avatar": "https://ui-avatars.com/api/?name=Daniel+Hernandez&background=random"
  },
  {
    "id": 12,
    "name": "Amelia Davis",
    "company": "Globex",
    "email": "amelia.davis@example.com",
    "phone": "(555) 395-7415",
    "industry": "Technology",
    "status": "Churned",
    "assignedRep": "Alex Morgan",
    "lastContact": "2026-06-08",
    "avatar": "https://ui-avatars.com/api/?name=Amelia+Davis&background=random"
  },
  {
    "id": 13,
    "name": "Mia Rodriguez",
    "company": "Soylent Corp",
    "email": "mia.rodriguez@example.com",
    "phone": "(555) 333-6780",
    "industry": "Manufacturing",
    "status": "Active",
    "assignedRep": "Alex Morgan",
    "lastContact": "2026-06-17",
    "avatar": "https://ui-avatars.com/api/?name=Mia+Rodriguez&background=random"
  },
  {
    "id": 14,
    "name": "David Hernandez",
    "company": "Umbrella Corp",
    "email": "david.hernandez@example.com",
    "phone": "(555) 403-6402",
    "industry": "Education",
    "status": "Inactive",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-25",
    "avatar": "https://ui-avatars.com/api/?name=David+Hernandez&background=random"
  },
  {
    "id": 15,
    "name": "Mia Lopez",
    "company": "Aperture Science",
    "email": "mia.lopez@example.com",
    "phone": "(555) 729-5588",
    "industry": "Manufacturing",
    "status": "Churned",
    "assignedRep": "Alex Morgan",
    "lastContact": "2026-06-16",
    "avatar": "https://ui-avatars.com/api/?name=Mia+Lopez&background=random"
  },
  {
    "id": 16,
    "name": "Joseph Garcia",
    "company": "Acme Corp",
    "email": "joseph.garcia@example.com",
    "phone": "(555) 283-6633",
    "industry": "Manufacturing",
    "status": "Inactive",
    "assignedRep": "Jessica Pearson",
    "lastContact": "2026-06-08",
    "avatar": "https://ui-avatars.com/api/?name=Joseph+Garcia&background=random"
  },
  {
    "id": 17,
    "name": "Emma Jackson",
    "company": "Soylent Corp",
    "email": "emma.jackson@example.com",
    "phone": "(555) 936-3600",
    "industry": "Consulting",
    "status": "Inactive",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-17",
    "avatar": "https://ui-avatars.com/api/?name=Emma+Jackson&background=random"
  },
  {
    "id": 18,
    "name": "Mia Miller",
    "company": "Globex",
    "email": "mia.miller@example.com",
    "phone": "(555) 290-9549",
    "industry": "Energy",
    "status": "Active",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-24",
    "avatar": "https://ui-avatars.com/api/?name=Mia+Miller&background=random"
  },
  {
    "id": 19,
    "name": "Amelia Anderson",
    "company": "Tyrell Corp",
    "email": "amelia.anderson@example.com",
    "phone": "(555) 727-6260",
    "industry": "Education",
    "status": "Active",
    "assignedRep": "Alex Morgan",
    "lastContact": "2026-06-30",
    "avatar": "https://ui-avatars.com/api/?name=Amelia+Anderson&background=random"
  },
  {
    "id": 20,
    "name": "Charles Thomas",
    "company": "Cyberdyne",
    "email": "charles.thomas@example.com",
    "phone": "(555) 859-7072",
    "industry": "Manufacturing",
    "status": "Churned",
    "assignedRep": "Jessica Pearson",
    "lastContact": "2026-06-27",
    "avatar": "https://ui-avatars.com/api/?name=Charles+Thomas&background=random"
  },
  {
    "id": 21,
    "name": "Olivia Gonzalez",
    "company": "Massive Dynamic",
    "email": "olivia.gonzalez@example.com",
    "phone": "(555) 619-5614",
    "industry": "Finance",
    "status": "Active",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-25",
    "avatar": "https://ui-avatars.com/api/?name=Olivia+Gonzalez&background=random"
  },
  {
    "id": 22,
    "name": "Amelia Johnson",
    "company": "Initech",
    "email": "amelia.johnson@example.com",
    "phone": "(555) 313-7507",
    "industry": "Technology",
    "status": "Inactive",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-08",
    "avatar": "https://ui-avatars.com/api/?name=Amelia+Johnson&background=random"
  },
  {
    "id": 23,
    "name": "Evelyn Moore",
    "company": "Globex",
    "email": "evelyn.moore@example.com",
    "phone": "(555) 414-5415",
    "industry": "Technology",
    "status": "Active",
    "assignedRep": "Mike Ross",
    "lastContact": "2026-06-27",
    "avatar": "https://ui-avatars.com/api/?name=Evelyn+Moore&background=random"
  },
  {
    "id": 24,
    "name": "Evelyn Anderson",
    "company": "Massive Dynamic",
    "email": "evelyn.anderson@example.com",
    "phone": "(555) 726-4778",
    "industry": "Education",
    "status": "Inactive",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-17",
    "avatar": "https://ui-avatars.com/api/?name=Evelyn+Anderson&background=random"
  },
  {
    "id": 25,
    "name": "Isabella Gonzalez",
    "company": "Stark Ind.",
    "email": "isabella.gonzalez@example.com",
    "phone": "(555) 108-1395",
    "industry": "Healthcare",
    "status": "Churned",
    "assignedRep": "Sarah Jenkins",
    "lastContact": "2026-06-25",
    "avatar": "https://ui-avatars.com/api/?name=Isabella+Gonzalez&background=random"
  }
];

export const mockLeads = [
  {
    "id": 1,
    "name": "Sophia Taylor",
    "company": "Soylent Corp",
    "email": "sophia.taylor@example.com",
    "phone": "(555) 817-8783",
    "dealValue": 38333,
    "status": "Contacted",
    "source": "Referral",
    "assignedRep": "Jessica Pearson",
    "expectedClose": "2026-09-10"
  },
  {
    "id": 2,
    "name": "Charlotte Gonzalez",
    "company": "Massive Dynamic",
    "email": "charlotte.gonzalez@example.com",
    "phone": "(555) 902-2005",
    "dealValue": 99682,
    "status": "Won",
    "source": "Event",
    "assignedRep": "Jessica Pearson",
    "expectedClose": "2026-09-07"
  },
  {
    "id": 3,
    "name": "Robert Williams",
    "company": "Cyberdyne",
    "email": "robert.williams@example.com",
    "phone": "(555) 229-2520",
    "dealValue": 87542,
    "status": "Qualified",
    "source": "Cold Call",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-08-15"
  },
  {
    "id": 4,
    "name": "Harper Martinez",
    "company": "Cyberdyne",
    "email": "harper.martinez@example.com",
    "phone": "(555) 499-9378",
    "dealValue": 86099,
    "status": "Won",
    "source": "Partner",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-07-16"
  },
  {
    "id": 5,
    "name": "Daniel Smith",
    "company": "Globex",
    "email": "daniel.smith@example.com",
    "phone": "(555) 198-7249",
    "dealValue": 36908,
    "status": "Contacted",
    "source": "Partner",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-09-12"
  },
  {
    "id": 6,
    "name": "Isabella Brown",
    "company": "Massive Dynamic",
    "email": "isabella.brown@example.com",
    "phone": "(555) 465-3299",
    "dealValue": 52295,
    "status": "Proposal",
    "source": "Event",
    "assignedRep": "Mike Ross",
    "expectedClose": "2026-08-02"
  },
  {
    "id": 7,
    "name": "Michael Martin",
    "company": "Globex",
    "email": "michael.martin@example.com",
    "phone": "(555) 347-3290",
    "dealValue": 25229,
    "status": "New",
    "source": "Web",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-09-17"
  },
  {
    "id": 8,
    "name": "Evelyn Martinez",
    "company": "Aperture Science",
    "email": "evelyn.martinez@example.com",
    "phone": "(555) 799-7121",
    "dealValue": 35262,
    "status": "Qualified",
    "source": "Partner",
    "assignedRep": "Sarah Jenkins",
    "expectedClose": "2026-09-16"
  },
  {
    "id": 9,
    "name": "Thomas Miller",
    "company": "Cyberdyne",
    "email": "thomas.miller@example.com",
    "phone": "(555) 797-8146",
    "dealValue": 10168,
    "status": "Contacted",
    "source": "Referral",
    "assignedRep": "Sarah Jenkins",
    "expectedClose": "2026-07-19"
  },
  {
    "id": 10,
    "name": "Amelia Davis",
    "company": "Soylent Corp",
    "email": "amelia.davis@example.com",
    "phone": "(555) 423-9094",
    "dealValue": 63985,
    "status": "New",
    "source": "Web",
    "assignedRep": "Sarah Jenkins",
    "expectedClose": "2026-07-23"
  },
  {
    "id": 11,
    "name": "Evelyn Garcia",
    "company": "Stark Ind.",
    "email": "evelyn.garcia@example.com",
    "phone": "(555) 562-1962",
    "dealValue": 94998,
    "status": "Proposal",
    "source": "Referral",
    "assignedRep": "Mike Ross",
    "expectedClose": "2026-09-08"
  },
  {
    "id": 12,
    "name": "Isabella Williams",
    "company": "Weyland-Yutani",
    "email": "isabella.williams@example.com",
    "phone": "(555) 343-7873",
    "dealValue": 65380,
    "status": "Won",
    "source": "Referral",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-09-22"
  },
  {
    "id": 13,
    "name": "Charles Moore",
    "company": "Wayne Ent.",
    "email": "charles.moore@example.com",
    "phone": "(555) 807-1373",
    "dealValue": 32507,
    "status": "New",
    "source": "Cold Call",
    "assignedRep": "Jessica Pearson",
    "expectedClose": "2026-08-10"
  },
  {
    "id": 14,
    "name": "Harper Moore",
    "company": "Tyrell Corp",
    "email": "harper.moore@example.com",
    "phone": "(555) 891-3352",
    "dealValue": 64034,
    "status": "Proposal",
    "source": "Event",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-08-16"
  },
  {
    "id": 15,
    "name": "William Thomas",
    "company": "Massive Dynamic",
    "email": "william.thomas@example.com",
    "phone": "(555) 305-4307",
    "dealValue": 41790,
    "status": "Contacted",
    "source": "Cold Call",
    "assignedRep": "Jessica Pearson",
    "expectedClose": "2026-07-15"
  },
  {
    "id": 16,
    "name": "Mia Martin",
    "company": "Soylent Corp",
    "email": "mia.martin@example.com",
    "phone": "(555) 179-2793",
    "dealValue": 35455,
    "status": "Proposal",
    "source": "Referral",
    "assignedRep": "Jessica Pearson",
    "expectedClose": "2026-09-28"
  },
  {
    "id": 17,
    "name": "Amelia Miller",
    "company": "Globex",
    "email": "amelia.miller@example.com",
    "phone": "(555) 839-2152",
    "dealValue": 73793,
    "status": "Won",
    "source": "Web",
    "assignedRep": "Mike Ross",
    "expectedClose": "2026-07-22"
  },
  {
    "id": 18,
    "name": "Harper Jones",
    "company": "Initech",
    "email": "harper.jones@example.com",
    "phone": "(555) 828-5572",
    "dealValue": 62831,
    "status": "Won",
    "source": "Cold Call",
    "assignedRep": "Alex Morgan",
    "expectedClose": "2026-07-03"
  }
];
