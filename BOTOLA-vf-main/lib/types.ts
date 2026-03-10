// Botola Ticket - TypeScript Types

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  city: string;
  stadium: string;
  founded: number;
  colors: { primary: string; secondary: string };
  description: string;
}

export interface StadiumSection {
  id: string;
  name: string;
  capacity: number;
  price: number;
  color: string;
  available: number;
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  capacity: number;
  image: string;
  sections: StadiumSection[];
  address: string;
  description: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  stadium: Stadium;
  date: string;
  time: string;
  competition: string;
  journee: number;
  status: 'upcoming' | 'live' | 'finished';
  score?: { home: number; away: number };
  availableTickets: number;
}

export interface Ticket {
  id: string;
  matchId: string;
  match: Match;
  sectionId: string;
  sectionName: string;
  seatNumber: string;
  price: number;
  qrCode: string;
  status: 'valid' | 'used' | 'cancelled';
}

export interface Reservation {
  id: string;
  userId: string;
  tickets: Ticket[];
  totalPrice: number;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  createdAt: string;
  role: 'user' | 'admin';
}

export interface CartItem {
  matchId: string;
  match: Match;
  sectionId: string;
  sectionName: string;
  quantity: number;
  price: number;
}
