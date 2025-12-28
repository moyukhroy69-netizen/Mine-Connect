
export enum Platform {
  JAVA = 'Java',
  BEDROCK = 'Bedrock'
}

export enum AppTab {
  FEED = 'feed',
  WIKI = 'wiki',
  LFG = 'lfg',
  LIBRARY = 'library',
  AI_CHAT = 'ai_chat',
  ROADMAP = 'roadmap',
  PROFILE = 'profile',
  LIVE_CHAT = 'live_chat'
}

export interface User {
  id: string;
  username: string;
  email?: string;
  avatar: string;
  bio?: string;
  isAdmin: boolean;
  isOwner?: boolean;
  isLoggedIn?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
}

export interface LibraryPost {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  tag: string;
  imageUrl?: string;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  timestamp: string;
}

export interface LFGPost {
  id: string;
  username: string;
  platform: Platform;
  serverId: string;
  description: string;
  timestamp: string;
}

export interface WikiEntry {
  name: string;
  type: 'mob' | 'item' | 'block';
  description: string;
  recipe?: string[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
  type: 'chat' | 'system';
}
