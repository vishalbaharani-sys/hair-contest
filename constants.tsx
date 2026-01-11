
import { Category, Submission, UserRole } from './types';

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Avant-Garde', description: 'Creative and experimental hair design.', isOpen: true },
  { id: 'cat2', name: 'Commercial Look', description: 'Salon-ready, everyday high-end looks.', isOpen: true },
  { id: 'cat3', name: 'Editorial Fashion', description: 'Hair photography for magazine covers.', isOpen: false },
];

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 'sub1',
    userId: 'user1',
    participantName: 'Marco Rossi',
    categoryId: 'cat1',
    title: 'Neon Waves',
    images: [
      'https://picsum.photos/seed/hair1/800/1200',
      'https://picsum.photos/seed/hair2/800/1200',
      'https://picsum.photos/seed/hair3/800/1200',
    ],
    submittedAt: '2023-10-24T10:00:00Z'
  },
  {
    id: 'sub2',
    userId: 'user2',
    participantName: 'Elena Gilbert',
    categoryId: 'cat1',
    title: 'Structure',
    images: [
      'https://picsum.photos/seed/hair4/800/1200',
      'https://picsum.photos/seed/hair5/800/1200',
      'https://picsum.photos/seed/hair6/800/1200',
    ],
    submittedAt: '2023-10-24T11:30:00Z'
  },
  {
    id: 'sub3',
    userId: 'user3',
    participantName: 'Julian Thorne',
    categoryId: 'cat2',
    title: 'Urban Chic',
    images: [
      'https://picsum.photos/seed/hair7/800/1200',
      'https://picsum.photos/seed/hair8/800/1200',
    ],
    submittedAt: '2023-10-24T14:15:00Z'
  }
];
