const fs = require('fs');
const path = require('path');

const firstNames = ['John', 'Sarah', 'Michael', 'Emma', 'David', 'Olivia', 'James', 'Sophia', 'Robert', 'Isabella', 'William', 'Mia', 'Joseph', 'Charlotte', 'Thomas', 'Amelia', 'Charles', 'Harper', 'Daniel', 'Evelyn'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const companies = ['Acme Corp', 'Globex', 'Soylent Corp', 'Initech', 'Umbrella Corp', 'Stark Ind.', 'Wayne Ent.', 'Massive Dynamic', 'Hooli', 'Pied Piper', 'Dunder Mifflin', 'Aperture Science', 'Cyberdyne', 'Tyrell Corp', 'Weyland-Yutani'];
const industries = ['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Energy', 'Consulting', 'Education'];
const customerStatuses = ['Active', 'Inactive', 'Churned'];
const leadStatuses = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
const sources = ['Referral', 'Web', 'Cold Call', 'Event', 'Partner'];
const reps = ['Alex Morgan', 'Sarah Jenkins', 'Mike Ross', 'Jessica Pearson'];

const generateCustomers = (count) => {
  const customers = [];
  for (let i = 1; i <= count; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    customers.push({
      id: i,
      name: `${fn} ${ln}`,
      company: companies[Math.floor(Math.random() * companies.length)],
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
      phone: `(555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      industry: industries[Math.floor(Math.random() * industries.length)],
      status: customerStatuses[Math.floor(Math.random() * customerStatuses.length)],
      assignedRep: reps[Math.floor(Math.random() * reps.length)],
      lastContact: `2026-06-${String(Math.floor(Math.random() * 30) + 1).padStart(2, '0')}`,
      avatar: `https://ui-avatars.com/api/?name=${fn}+${ln}&background=random`
    });
  }
  return customers;
};

const generateLeads = (count) => {
  const leads = [];
  for (let i = 1; i <= count; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    leads.push({
      id: i,
      name: `${fn} ${ln}`,
      company: companies[Math.floor(Math.random() * companies.length)],
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
      phone: `(555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      dealValue: Math.floor(Math.random() * 90000) + 10000,
      status: leadStatuses[Math.floor(Math.random() * leadStatuses.length)],
      source: sources[Math.floor(Math.random() * sources.length)],
      assignedRep: reps[Math.floor(Math.random() * reps.length)],
      expectedClose: `2026-0${Math.floor(Math.random() * 3) + 7}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
    });
  }
  return leads;
};

const customers = generateCustomers(25);
const leads = generateLeads(18);

const appendContent = `

export const mockCustomers = ${JSON.stringify(customers, null, 2)};

export const mockLeads = ${JSON.stringify(leads, null, 2)};
`;

const filePath = path.join(__dirname, 'src', 'data', 'mockData.ts');
fs.appendFileSync(filePath, appendContent);
console.log('Mock data appended.');
