import type { User } from '../../interfaces/UserInterface';

/**
 * Mock user profiles — NO passwords or secrets stored here.
 */
export const mockUsers: User[] = [
  {
    id: 'usr-customer-1',
    name: 'Areeba Khan',
    email: 'areeba@example.com',
    phone: '03123456789',
    role: 'customer',
    emailVerified: true,
    addresses: [
      {
        id: 'addr-1',
        label: 'Home',
        fullName: 'Areeba Khan',
        phone: '03123456789',
        addressLine1: 'House 42-B, Street 7, Gulberg III',
        city: 'Lahore',
        state: 'Punjab',
        postalCode: '54660',
        isDefault: true,
      },
      {
        id: 'addr-2',
        label: 'Studio',
        fullName: 'Areeba Khan',
        phone: '03001234567',
        addressLine1: 'Suite 14, Clifton Block 5',
        city: 'Karachi',
        state: 'Sindh',
        postalCode: '75600',
        isDefault: false,
      },
    ],
    createdAt: '2026-02-12T09:30:00Z',
  },
  {
    id: 'usr-admin-1',
    name: 'NOIRE Demo Admin',
    email: 'admin@noirestudio.pk',
    phone: '03120000000',
    role: 'admin',
    emailVerified: true,
    addresses: [],
    createdAt: '2026-01-01T00:00:00Z',
  },
];
