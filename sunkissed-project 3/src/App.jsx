import React, { useState, useEffect } from 'react';
import { Star, Plus, Search, User, Download, Upload, Edit2, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react';

const COLOR_SCHEMES = {
  sunkissed: {
    name: 'Sun-kissed Shelves',
    societyName: 'Sun-kissed Society',
    societyEmoji: '☀️',
    colors: ['#f06292', '#fdd835', '#f48fb1', '#fbc02d', '#e91e63', '#fff176'],
    spineColors: ['#f06292','#fdd835','#f48fb1','#fbc02d','#e91e63','#fff176','#f50057','#fce4ec','#f9a825'],
    sidebar: '#fff5f8', sidebarBorder: '#fce4ec', sidebarText: '#c2185b',
    sidebarTextMuted: '#f48fb1', sidebarActive: '#fce4ec', sidebarActiveText: '#880e4f',
    sidebarHover: '#fef9e7', accent: '#f06292', accentText: '#fff',
    bg: '#fffdf7', statBg: '#fff9e6', statBorder: '#fde68a',
    societyBg: '#fff5f8', societyBorder: '#fce4ec', societyCardBg: '#fffdf7',
    shelfBg: '#fff9e6', shelfBorder: '#fdd835', progressBg: '#fde68a',
    badge: '#f06292', badgeText: '#fff', gradient: 'from-pink-100 to-yellow-100'
  },
  ocean: {
    name: 'Ocean Organization',
    societyName: 'Ocean Organization',
    societyEmoji: '🌊',
    colors: ['#2196f3', '#81d4fa', '#64b5d9', '#b3d9f5', '#1565c0', '#4fc3f7'],
    spineColors: ['#2196f3','#81d4fa','#0d6ea0','#b3d9f5','#1565c0','#64b5d9','#c9e8f8','#0288d1','#4fc3f7'],
    sidebar: '#e8f4fd', sidebarBorder: '#b3d9f5', sidebarText: '#0d6ea0',
    sidebarTextMuted: '#64b5d9', sidebarActive: '#c9e8f8', sidebarActiveText: '#084d72',
    sidebarHover: '#dff0fb', accent: '#2196f3', accentText: '#fff',
    bg: '#f0f8ff', statBg: '#e8f4fd', statBorder: '#b3d9f5',
    societyBg: '#e8f4fd', societyBorder: '#b3d9f5', societyCardBg: '#f0f8ff',
    shelfBg: '#dff0fb', shelfBorder: '#81d4fa', progressBg: '#b3d9f5',
    badge: '#2196f3', badgeText: '#fff', gradient: 'from-blue-100 to-cyan-100'
  },
  newKicks: {
    name: 'New Kicks',
    societyName: 'Sun-kissed Society',
    societyEmoji: '☀️',
    colors: ['#FD8A8A', '#FFCBCB', '#9EA1D4', '#F1F7B5', '#A8D1D1', '#DFEBEB'],
    spineColors: ['#FD8A8A','#FFCBCB','#9EA1D4','#F1F7B5','#A8D1D1','#DFEBEB','#FFB7B2','#DDA0DD','#B2F7EF'],
    sidebar: '#fce7f3', sidebarBorder: '#f8bbd0', sidebarText: '#c2185b',
    sidebarTextMuted: '#f48fb1', sidebarActive: '#f8bbd0', sidebarActiveText: '#880e4f',
    sidebarHover: '#fce7f3', accent: '#e91e63', accentText: '#fff',
    bg: '#fdf6fa', statBg: '#fce7f3', statBorder: '#f8bbd0',
    societyBg: '#fce7f3', societyBorder: '#f8bbd0', societyCardBg: '#fdf6fa',
    shelfBg: '#fce7f3', shelfBorder: '#f48fb1', progressBg: '#f8bbd0',
    badge: '#e91e63', badgeText: '#fff', gradient: 'from-pink-100 to-purple-100'
  },
  lavender: {
    name: 'Lavender Dreams',
    societyName: 'Sun-kissed Society',
    societyEmoji: '💜',
    colors: ['#E6E6FA', '#D8BFD8', '#DDA0DD', '#F0E6FF', '#E0BBE4', '#D4A5A5'],
    spineColors: ['#9c27b0','#ce93d8','#7b1fa2','#e1bee7','#6a1b9a','#ba68c8','#ab47bc','#f3e5f5','#8e24aa'],
    sidebar: '#f3e5f5', sidebarBorder: '#e1bee7', sidebarText: '#6a1b9a',
    sidebarTextMuted: '#ba68c8', sidebarActive: '#e1bee7', sidebarActiveText: '#4a148c',
    sidebarHover: '#f8f0fc', accent: '#9c27b0', accentText: '#fff',
    bg: '#faf5ff', statBg: '#f3e5f5', statBorder: '#e1bee7',
    societyBg: '#f3e5f5', societyBorder: '#e1bee7', societyCardBg: '#faf5ff',
    shelfBg: '#f3e5f5', shelfBorder: '#ce93d8', progressBg: '#e1bee7',
    badge: '#9c27b0', badgeText: '#fff', gradient: 'from-purple-100 to-pink-100'
  },
  mint: {
    name: 'Mint Breeze',
    societyName: 'Sun-kissed Society',
    societyEmoji: '🌿',
    colors: ['#B2F7EF', '#C7FFDA', '#A0E7E5', '#B4F8C8', '#D4F1F4', '#CCFBF1'],
    spineColors: ['#00897b','#80cbc4','#00695c','#b2dfdb','#00796b','#4db6ac','#a7ffeb','#1de9b6','#00bfa5'],
    sidebar: '#e0f2f1', sidebarBorder: '#b2dfdb', sidebarText: '#00695c',
    sidebarTextMuted: '#4db6ac', sidebarActive: '#b2dfdb', sidebarActiveText: '#004d40',
    sidebarHover: '#e8f5e9', accent: '#00897b', accentText: '#fff',
    bg: '#f0fffe', statBg: '#e0f2f1', statBorder: '#b2dfdb',
    societyBg: '#e0f2f1', societyBorder: '#b2dfdb', societyCardBg: '#f0fffe',
    shelfBg: '#e0f2f1', shelfBorder: '#80cbc4', progressBg: '#b2dfdb',
    badge: '#00897b', badgeText: '#fff', gradient: 'from-teal-100 to-green-100'
  },
  sunset: {
    name: 'Sunset Glow',
    societyName: 'Sun-kissed Society',
    societyEmoji: '🌅',
    colors: ['#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#FF9AA2'],
    spineColors: ['#ff7043','#ffab91','#f4511e','#ffccbc','#e64a19','#ff8a65','#ffd54f','#ffb300','#ff6f00'],
    sidebar: '#fff3e0', sidebarBorder: '#ffe0b2', sidebarText: '#e64a19',
    sidebarTextMuted: '#ff8a65', sidebarActive: '#ffe0b2', sidebarActiveText: '#bf360c',
    sidebarHover: '#fff8e1', accent: '#ff7043', accentText: '#fff',
    bg: '#fffaf5', statBg: '#fff3e0', statBorder: '#ffe0b2',
    societyBg: '#fff3e0', societyBorder: '#ffe0b2', societyCardBg: '#fffaf5',
    shelfBg: '#fff3e0', shelfBorder: '#ffcc02', progressBg: '#ffe0b2',
    badge: '#ff7043', badgeText: '#fff', gradient: 'from-orange-100 to-yellow-100'
  }
};

const getScheme = (name) => COLOR_SCHEMES[name] || COLOR_SCHEMES.sunkissed;

const EMOJIS = { books: '📚', movies: '🎬', tv: '📺', music: '🎵' };


// ─── SUPABASE CONFIG ─────────────────────────────────────────────────────────
const SUPABASE_URL = 'https://qtulldlkvxwdvhddebmr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0dWxsZGxrdnh3ZHZoZGRlYm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNDI3MTYsImV4cCI6MjA4ODkxODcxNn0.WY6enghLDXZPGKDEbVd0cJp5_BsQ5zQMDC2XO87tzAE';

// ─── FRIEND CODE HELPER ──────────────────────────────────────────────────────
// Converts any profile ID (UUID or timestamp) to a short 10-char uppercase code
const toFriendCode = (id) => id ? id.replace(/-/g, '').slice(0, 10).toUpperCase() : '';
// Reverse lookup: given a short code, find the full profile ID from friend_profiles
const fromFriendCode = async (code) => {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/friend_profiles?friend_code=eq.${encodeURIComponent(code)}&select=id`,
      { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } }
    );
    if (res.ok) {
      const rows = await res.json();
      if (rows && rows.length > 0) return rows[0].id;
    }
  } catch(e) {}
  return null;
};
// ─────────────────────────────────────────────────────────────────────────────

// ─── SUPABASE AUTH ────────────────────────────────────────────────────────────
let _authToken = null;
let _currentUser = null;

const _auth = {
  async signUp(email, password, name) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
      body: JSON.stringify({ email, password, data: { name } }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message || data.msg || 'Signup failed');
    if (data.access_token) {
      _authToken = data.access_token;
      _currentUser = { id: data.user.id, email: data.user.email, name: data.user.user_metadata?.name || name };
    }
    return data;
  },
  async signIn(email, password) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.error || data.error_description) throw new Error(data.error_description || data.error || 'Login failed');
    _authToken = data.access_token;
    _currentUser = { id: data.user.id, email: data.user.email, name: data.user.user_metadata?.name || email.split('@')[0] };
    localStorage.setItem('sn:auth_token', data.access_token);
    localStorage.setItem('sn:refresh_token', data.refresh_token);
    return _currentUser;
  },
  async signOut() {
    _authToken = null;
    _currentUser = null;
    localStorage.removeItem('sn:auth_token');
    localStorage.removeItem('sn:refresh_token');
  },
  async restoreSession() {
    const token = localStorage.getItem('sn:auth_token');
    const refresh = localStorage.getItem('sn:refresh_token');
    if (!token) return null;
    // Wrap in a timeout so it never hangs forever
    const withTimeout = (promise, ms) => Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))
    ]);
    try {
      const res = await withTimeout(fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
      }), 5000);
      if (res.ok) {
        const user = await res.json();
        _authToken = token;
        _currentUser = { id: user.id, email: user.email, name: user.user_metadata?.name || user.email.split('@')[0] };
        return _currentUser;
      }
      if (refresh) {
        const r2 = await withTimeout(fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
          body: JSON.stringify({ refresh_token: refresh }),
        }), 5000);
        const d2 = await r2.json();
        if (d2.access_token) {
          _authToken = d2.access_token;
          localStorage.setItem('sn:auth_token', d2.access_token);
          localStorage.setItem('sn:refresh_token', d2.refresh_token);
          _currentUser = { id: d2.user.id, email: d2.user.email, name: d2.user.user_metadata?.name || d2.user.email.split('@')[0] };
          return _currentUser;
        }
      }
    } catch(e) {
      console.log('Session restore failed or timed out:', e.message);
    }
    localStorage.removeItem('sn:auth_token');
    localStorage.removeItem('sn:refresh_token');
    return null;
  }
};

// ─── SUPABASE DB (user data) ──────────────────────────────────────────────────
const _db = {
  _headers() {
    return {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}`,
    };
  },
  async upsert(table, data) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: { ...this._headers(), 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify(data),
      });
      return res.ok;
    } catch(e) { console.error('DB upsert error:', e); return false; }
  },
  async get(table, userId) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?user_id=eq.${userId}&select=*`, {
        headers: this._headers(),
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows && rows.length > 0 ? rows[0] : null;
    } catch(e) { return null; }
  },
  async getPublicProfile(profileId) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/friend_profiles?id=eq.${encodeURIComponent(profileId)}&select=*`, {
        headers: this._headers(),
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows && rows.length > 0 ? rows[0] : null;
    } catch(e) { return null; }
  },
  // Bulk save multiple key/value pairs to user_data — used by restore
  async bulkSave(userId, entries) {
    try {
      const rows = entries.map(({ key, value }) => ({ user_id: userId, key, value }));
      const res = await fetch(`${SUPABASE_URL}/rest/v1/user_data`, {
        method: 'POST',
        headers: { ...this._headers(), 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify(rows),
      });
      return res.ok;
    } catch(e) { console.error('bulkSave error:', e); return false; }
  },
};

// ─── STORAGE SHIM (Supabase-backed) ─────────────────────────────────────────
// Personal data uses Supabase user_data table keyed by user_id + key
// Shared/friend data uses friend_profiles table
// Falls back to localStorage if not logged in

const _storage = {
  get: async (key, shared = false) => {
    if (shared) {
      const id = key.replace('sunkissed-shelves-public-', '');
      const row = await _db.getPublicProfile(id);
      if (!row) return null;
      const value = JSON.stringify({
        name: row.name,
        colorScheme: row.color_scheme,
        items: row.items,
        publishedAt: row.published_at,
      });
      return { key, value, shared: true };
    }
    // ALWAYS try Supabase first if logged in — this enables any-device access
    if (_currentUser) {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/user_data?user_id=eq.${_currentUser.id}&key=eq.${encodeURIComponent(key)}&select=value`,
          { headers: _db._headers() }
        );
        if (res.ok) {
          const rows = await res.json();
          if (rows && rows.length > 0) {
            // Sync to localStorage as cache
            localStorage.setItem('sn:' + key, rows[0].value);
            return { key, value: rows[0].value, shared: false };
          }
        }
      } catch(e) {}
    }
    // Fall back to localStorage cache
    const val = localStorage.getItem('sn:' + key);
    return val !== null ? { key, value: val, shared: false } : null;
  },
  set: async (key, value, shared = false) => {
    if (shared) {
      try {
        const data = JSON.parse(value);
        const fullId = data.id || key.replace('sunkissed-shelves-public-', '');
        await _db.upsert('friend_profiles', {
          id: fullId,
          friend_code: fullId.replace(/-/g, '').slice(0, 10).toUpperCase(),
          name: data.name,
          color_scheme: data.colorScheme,
          items: data.items,
          published_at: new Date().toISOString(),
        });
      } catch(e) {}
      return { key, value, shared: true };
    }
    // Save to Supabase if logged in
    if (_currentUser) {
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/user_data`, {
          method: 'POST',
          headers: { ..._db._headers(), 'Prefer': 'resolution=merge-duplicates' },
          body: JSON.stringify({ user_id: _currentUser.id, key, value }),
        });
      } catch(e) {}
    }
    localStorage.setItem('sn:' + key, value);
    return { key, value, shared: false };
  },
  delete: async (key, shared = false) => {
    if (!shared) {
      if (_currentUser) {
        try {
          await fetch(
            `${SUPABASE_URL}/rest/v1/user_data?user_id=eq.${_currentUser.id}&key=eq.${encodeURIComponent(key)}`,
            { method: 'DELETE', headers: _db._headers() }
          );
        } catch(e) {}
      }
      localStorage.removeItem('sn:' + key);
    }
    return { key, deleted: true, shared };
  },
  list: async (prefix = '', shared = false) => {
    if (shared) return { keys: [], prefix, shared: true };
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('sn:' + prefix)) keys.push(k.slice(3));
    }
    return { keys, prefix, shared: false };
  }
};

// Mount as window.storage so all existing code works unchanged
if (typeof window !== 'undefined') window.storage = _storage;
// ─────────────────────────────────────────────────────────────────────────────
export default function SunkissedShelves() {
  // Auth state
  const [authUser, setAuthUser] = useState(null); // logged in user
  const [authLoading, setAuthLoading] = useState(false);

  const [profiles, setProfiles] = useState([]);
  const [currentProfile, setCurrentProfile] = useState(null);
  const [items, setItems] = useState([]);
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showProfileSelector, setShowProfileSelector] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSectionForm, setShowSectionForm] = useState(false);
  
  // New features
  const [sortBy, setSortBy] = useState('dateAdded-desc');
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [yearlyGoal, setYearlyGoal] = useState(null);
  const [showGoalsModal, setShowGoalsModal] = useState(false);
  const [customBackground, setCustomBackground] = useState(null);
  const [showBackgroundModal, setShowBackgroundModal] = useState(false);
  const [showMagazineModal, setShowMagazineModal] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Story Diaries
  const [activeView, setActiveView] = useState('library'); // 'library' | 'diaries' | 'friend' | 'newsletter' | 'society' | 'messages'
  const [unreadMessages, setUnreadMessages] = useState(0);
  const lastCheckedRef = React.useRef(null);

  // Friends
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]); // incoming requests
  const [showFriendsModal, setShowFriendsModal] = useState(false);
  const [showFriendRequestPopup, setShowFriendRequestPopup] = useState(false);
  const [viewingFriend, setViewingFriend] = useState(null);

  // Restore session on mount so user stays logged in
  useEffect(() => {
    const init = async () => {
      try {
        const token = localStorage.getItem('sn:auth_token');
        if (token) {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 4000);
          try {
            const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
              headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` },
              signal: controller.signal,
            });
            clearTimeout(timeout);
            if (res.ok) {
              const user = await res.json();
              _authToken = token;
              _currentUser = { id: user.id, email: user.email, name: user.user_metadata?.name || user.email.split('@')[0] };
              setAuthUser(_currentUser);
              setIsLoading(true);
              await loadProfiles();
              setIsLoading(false);
            }
          } catch(e) { clearTimeout(timeout); }
        }
      } catch(e) {}
      setAuthLoading(false);
    };
    init();
  }, []);

  // Load items when profile changes
  useEffect(() => {
    if (currentProfile) {
      loadItems();
    }
  }, [currentProfile]);

  // Poll for new messages every 30 seconds
  useEffect(() => {
    if (!currentProfile || !_currentUser) return;
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const checkMessages = async () => {
      try {
        const since = lastCheckedRef.current || new Date(Date.now() - 60000).toISOString();
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/messages?recipient_id=eq.${currentProfile.id}&created_at=gt.${since}&select=*&order=created_at.desc`,
          { headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` } }
        );
        if (res.ok) {
          const newMsgs = await res.json();
          if (newMsgs && newMsgs.length > 0) {
            setUnreadMessages(prev => prev + newMsgs.length);
            // Show browser notification
            if ('Notification' in window && Notification.permission === 'granted') {
              newMsgs.forEach(msg => {
                new Notification('💬 New message on Sun-kissed Shelves!', {
                  body: `${msg.sender_name}: ${msg.content.slice(0, 80)}`,
                  icon: '/favicon.svg',
                });
              });
            }
          }
          lastCheckedRef.current = new Date().toISOString();
        }
      } catch(e) {}
    };

    checkMessages();
    const interval = setInterval(checkMessages, 30000);
    return () => clearInterval(interval);
  }, [currentProfile]);

  const safeGet = async (key, shared = false) => {
    try {
      const r = await window.storage.get(key, shared);
      return r ? r.value : null;
    } catch (e) {
      return null;
    }
  };

  // Direct save to both Supabase and localStorage — never loses data
  const safeSave = async (key, value) => {
    localStorage.setItem("sn:" + key, value);
    if (_currentUser) {
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/user_data`, {
          method: "POST",
          headers: { ..._db._headers(), "Prefer": "resolution=merge-duplicates" },
          body: JSON.stringify({ user_id: _currentUser.id, key, value }),
        });
      } catch(e) {}
    }
  };

  const loadProfiles = async () => {
    try {
      const raw = await safeGet('sunkissed-shelves-profiles');
      const profilesList = raw ? JSON.parse(raw) : [];
      setProfiles(profilesList);

      if (profilesList.length > 0) {
        const lastId = await safeGet('sunkissed-shelves-last-profile');
        const profile = profilesList.find(p => p.id === lastId) || profilesList[0];
        setCurrentProfile(profile);
      }
    } catch (error) {
      console.error('loadProfiles error:', error);
      setProfiles([]);
    } finally {
      setIsLoading(false);
    }
  };


  const loadItems = async () => {
    if (!currentProfile) return;
    try {
      // Load colorScheme first so theme is correct immediately
      const savedScheme = await safeGet(`sunkissed-shelves-colorscheme-${currentProfile.id}`);
      if (savedScheme && savedScheme !== currentProfile.colorScheme) {
        setCurrentProfile(prev => ({ ...prev, colorScheme: savedScheme }));
      }
      const raw = await safeGet(`sunkissed-shelves-items-${currentProfile.id}`);
      const itemsList = raw ? JSON.parse(raw) : [];
      setItems(itemsList);

      // Sections
      const sectionsRaw = await safeGet(`sunkissed-shelves-sections-${currentProfile.id}`);
      const sectionsList = sectionsRaw ? JSON.parse(sectionsRaw) : [
        { id: 'currently-watching', name: 'Currently Watching', color: '#FD8A8A' },
        { id: 'want-to-watch', name: 'Want to Watch', color: '#A8D1D1' },
        { id: 'to-be-read', name: 'To Be Read', color: '#9EA1D4' },
        { id: 'listened-to', name: 'Listened To', color: '#FFD700' },
        { id: 'completed-liked', name: 'Completed and Liked', color: '#77DD77' },
        { id: 'completed-disliked', name: 'Completed and Disliked', color: '#FF6B6B' },
      ];
      setSections(sectionsList);

      // Yearly goal
      const goalRaw = await safeGet(`sunkissed-shelves-goal-${currentProfile.id}`);
      setYearlyGoal(goalRaw ? JSON.parse(goalRaw) : null);

      // Custom background
      const bgRaw = await safeGet(`sunkissed-shelves-background-${currentProfile.id}`);
      setCustomBackground(bgRaw || null);

      // Subscription status
      const subRaw = await safeGet(`sunkissed-shelves-subscribed-${currentProfile.id}`);
      setIsSubscribed(subRaw === 'true');

      // Friends list
      const friendsRaw = await safeGet(`sunkissed-shelves-friends-${currentProfile.id}`);
      setFriends(friendsRaw ? JSON.parse(friendsRaw) : []);

      // Incoming friend requests from Supabase
      try {
        const reqRes = await fetch(
          `${SUPABASE_URL}/rest/v1/friend_requests?to_id=eq.${currentProfile.id}&status=eq.pending&select=*`,
          { headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` } }
        );
        if (reqRes.ok) {
          const reqs = await reqRes.json();
          setFriendRequests(reqs || []);
          if (reqs && reqs.length > 0) setShowFriendRequestPopup(true);
        }
      } catch(e) {}

      // Publish public profile data for friends (shared storage)
      try {
        const publicData = {
          name: currentProfile.name,
          colorScheme: currentProfile.colorScheme || 'sunkissed',
          items: itemsList,
          publishedAt: new Date().toISOString(),
        };
        await window.storage.set(`sunkissed-shelves-public-${currentProfile.id}`, JSON.stringify(publicData), true);
      } catch (e) { console.warn('Could not publish public profile:', e); }

    } catch (error) {
      console.error('loadItems error:', error);
      setItems([]);
      setSections([
        { id: 'currently-watching', name: 'Currently Watching', color: '#FD8A8A' },
        { id: 'want-to-watch', name: 'Want to Watch', color: '#A8D1D1' },
        { id: 'to-be-read', name: 'To Be Read', color: '#9EA1D4' },
        { id: 'listened-to', name: 'Listened To', color: '#FFD700' },
        { id: 'completed-liked', name: 'Completed and Liked', color: '#77DD77' },
        { id: 'completed-disliked', name: 'Completed and Disliked', color: '#FF6B6B' },
      ]);
    }
  };

  const saveFriends = async (newFriends) => {
    setFriends(newFriends);
    const key = `sunkissed-shelves-friends-${currentProfile.id}`;
    const value = JSON.stringify(newFriends);
    // Save to localStorage immediately
    localStorage.setItem('sn:' + key, value);
    // Save to Supabase explicitly
    if (_currentUser) {
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/user_data`, {
          method: 'POST',
          headers: { ..._db._headers(), 'Prefer': 'resolution=merge-duplicates' },
          body: JSON.stringify({ user_id: _currentUser.id, key, value }),
        });
      } catch(e) { console.error('saveFriends Supabase error:', e); }
    }
  };

  const addFriendByCode = async (code) => {
    const shortCode = code.trim().toUpperCase(); // accept lowercase too
    if (friends.find(f => f.friendCode === shortCode)) return { error: 'Already friends with this person!' };
    if (shortCode === toFriendCode(currentProfile.id)) return { error: "That's your own code!" };
    try {
      // Look up by short friend_code in Supabase
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/friend_profiles?friend_code=eq.${encodeURIComponent(shortCode)}&select=*`,
        { headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` } }
      );
      if (!res.ok) return { error: 'Could not connect. Try again!' };
      const rows = await res.json();
      if (!rows || rows.length === 0) return { error: 'Code not found. Make sure your friend has opened their Sun-kissed Shelves at least once.' };
      const row = rows[0];
      const friendFullId = row.id;

      // Check if request already sent
      const checkRes = await fetch(
        `${SUPABASE_URL}/rest/v1/friend_requests?from_id=eq.${currentProfile.id}&to_id=eq.${friendFullId}&select=id`,
        { headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` } }
      );
      if (checkRes.ok) {
        const existing = await checkRes.json();
        if (existing && existing.length > 0) return { error: 'Friend request already sent!' };
      }

      // Send friend request
      const reqRes = await fetch(`${SUPABASE_URL}/rest/v1/friend_requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          from_id: currentProfile.id,
          from_name: currentProfile.name,
          to_id: friendFullId,
          status: 'pending',
          created_at: new Date().toISOString(),
        }),
      });
      if (!reqRes.ok) return { error: 'Could not send request. Try again!' };
      
      // Also automatically add each other as friends (mutual)
      const myPublicRow = await _db.getPublicProfile(currentProfile.id);
      const myName = myPublicRow?.name || currentProfile.name;
      
      // Add friend to my list
      const myNewFriend = { id: friendFullId, name: row.name, friendCode: row.friend_code, addedAt: new Date().toISOString() };
      const updatedFriends = [...friends, myNewFriend];
      await saveFriends(updatedFriends);
      
      // Add me to their list via Supabase user_data
      try {
        const theirFriendsRes = await fetch(
          `${SUPABASE_URL}/rest/v1/user_data?user_id=eq.${friendFullId}&key=eq.sun-kissed-shelves-friends-${friendFullId}&select=value`,
          { headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` } }
        );
        let theirFriends = [];
        if (theirFriendsRes.ok) {
          const rows = await theirFriendsRes.json();
          if (rows && rows.length > 0) theirFriends = JSON.parse(rows[0].value);
        }
        const alreadyFriends = theirFriends.find(f => f.id === currentProfile.id);
        if (!alreadyFriends) {
          const meAsTheirFriend = { id: currentProfile.id, name: myName, friendCode: toFriendCode(currentProfile.id), addedAt: new Date().toISOString() };
          const theirNewFriends = [...theirFriends, meAsTheirFriend];
          await fetch(`${SUPABASE_URL}/rest/v1/user_data`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}`, 'Prefer': 'resolution=merge-duplicates' },
            body: JSON.stringify({ user_id: friendFullId, key: `sun-kissed-shelves-friends-${friendFullId}`, value: JSON.stringify(theirNewFriends) }),
          });
        }
      } catch(e) { console.log('Could not add mutual friend:', e); }
      
      return { success: true, name: row.name, requested: false };
    } catch (e) {
      return { error: 'Could not connect. Try again!' };
    }
  };

  const acceptFriendRequest = async (request) => {
    try {
      // Update request status
      await fetch(
        `${SUPABASE_URL}/rest/v1/friend_requests?id=eq.${request.id}`,
        {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'apikey': SUPABASE_ANON_KEY, 
            'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` 
          },
          body: JSON.stringify({ status: 'accepted' }),
        }
      );
      // Add to both friends lists
      const newFriend = { id: request.from_id, name: request.from_name, addedAt: new Date().toISOString() };
      await saveFriends([...friends, newFriend]);
      setFriendRequests(prev => prev.filter(r => r.id !== request.id));
    } catch(e) {}
  };

  const declineFriendRequest = async (request) => {
    try {
      await fetch(
        `${SUPABASE_URL}/rest/v1/friend_requests?id=eq.${request.id}`,
        {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'apikey': SUPABASE_ANON_KEY, 
            'Authorization': `Bearer ${_authToken || SUPABASE_ANON_KEY}` 
          },
          body: JSON.stringify({ status: 'declined' }),
        }
      );
      setFriendRequests(prev => prev.filter(r => r.id !== request.id));
    } catch(e) {}
  };

  const removeFriend = async (friendId) => {
    await saveFriends(friends.filter(f => f.id !== friendId));
  };

  const loadFriendData = async (friendId) => {
    try {
      const raw = await safeGet(`sunkissed-shelves-public-${friendId}`, true);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  };

  const saveYearlyGoal = async (goal) => {
    setYearlyGoal(goal);
    await safeSave(`sunkissed-shelves-goal-${currentProfile.id}`, JSON.stringify(goal));
  };

  const saveCustomBackground = async (bgUrl) => {
    setCustomBackground(bgUrl);
    if (bgUrl) {
      await safeSave(`sunkissed-shelves-background-${currentProfile.id}`, bgUrl);
    } else {
      try {
        await window.storage.delete(`sunkissed-shelves-background-${currentProfile.id}`);
      } catch (e) {}
    }
  };

  const toggleStarred = async (itemId) => {
    const newItems = items.map(item => 
      item.id === itemId ? { ...item, starred: !item.starred } : item
    );
    await saveItems(newItems);
  };

  const saveSubscription = async (email) => {
    setIsSubscribed(true);
    await safeSave(`sunkissed-shelves-subscribed-${currentProfile.id}`, 'true');
    await safeSave(`sunkissed-shelves-subscriber-email-${currentProfile.id}`, email);
  };

  const saveProfiles = async (newProfiles) => {
    await safeSave('sunkissed-shelves-profiles', JSON.stringify(newProfiles));
    setProfiles(newProfiles);
  };

  const saveItems = async (newItems) => {
    await safeSave(`sunkissed-shelves-items-${currentProfile.id}`, JSON.stringify(newItems));
    setItems(newItems);
    // Keep public profile fresh so friends see latest data
    try {
      const publicData = {
        id: currentProfile.id,
        name: currentProfile.name,
        colorScheme: currentProfile.colorScheme || 'sunkissed',
        items: newItems,
        publishedAt: new Date().toISOString(),
      };
      await window.storage.set(`sunkissed-shelves-public-${currentProfile.id}`, JSON.stringify(publicData), true);
    } catch (e) {}
  };

  const saveSections = async (newSections) => {
    await safeSave(`sunkissed-shelves-sections-${currentProfile.id}`, JSON.stringify(newSections));
    setSections(newSections);
  };

  const addSection = async (sectionName, sectionColor) => {
    const newSection = { 
      id: Date.now().toString(), 
      name: sectionName,
      color: sectionColor || (getScheme(currentProfile.colorScheme || 'sunkissed').colors)[0]
    };
    await saveSections([...sections, newSection]);
  };

  const deleteSection = async (sectionId) => {
    // Remove section from all items
    const newItems = items.map(item => ({
      ...item,
      sections: (item.sections || []).filter(s => s !== sectionId)
    }));
    await saveItems(newItems);
    
    // Remove the section
    await saveSections(sections.filter(s => s.id !== sectionId));
  };

  const toggleItemSection = async (itemId, sectionId) => {
    const newItems = items.map(item => {
      if (item.id === itemId) {
        const itemSections = item.sections || [];
        const hasSection = itemSections.includes(sectionId);
        return {
          ...item,
          sections: hasSection 
            ? itemSections.filter(s => s !== sectionId)
            : [...itemSections, sectionId]
        };
      }
      return item;
    });
    await saveItems(newItems);
  };

  const createProfile = async (name) => {
    // Generate a 10-digit numeric friend code
    const profileId = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const newProfile = { id: profileId, name: authUser?.name || name, colorScheme: 'sunkissed' };
    const newProfiles = [...profiles, newProfile];
    await saveProfiles(newProfiles);
    setCurrentProfile(newProfile);
    await safeSave('sunkissed-shelves-last-profile', newProfile.id);
    setShowProfileSelector(false);
  };

  const switchProfile = async (profile) => {
    setCurrentProfile(profile);
    await safeSave('sunkissed-shelves-last-profile', profile.id);
    setShowProfileSelector(false);
  };

  const updateProfileColorScheme = async (profileId, colorScheme) => {
    const newProfiles = profiles.map(p => 
      p.id === profileId ? { ...p, colorScheme } : p
    );
    // Use safeSave with the exact key safeGet reads from
    await safeSave('sunkissed-shelves-profiles', JSON.stringify(newProfiles));
    // Also save colorScheme separately as a dedicated key for quick lookup
    await safeSave(`sunkissed-shelves-colorscheme-${profileId}`, colorScheme);
    setProfiles(newProfiles);
    if (currentProfile.id === profileId) {
      setCurrentProfile({ ...currentProfile, colorScheme });
    }
  };

  const deleteProfile = async (profileId) => {
    const newProfiles = profiles.filter(p => p.id !== profileId);
    await saveProfiles(newProfiles);
    try {
      await window.storage.delete(`sunkissed-shelves-items-${profileId}`);
    } catch (error) {}
    
    if (currentProfile?.id === profileId) {
      if (newProfiles.length > 0) {
        switchProfile(newProfiles[0]);
      } else {
        setCurrentProfile(null);
      }
    }
  };

  const addOrUpdateItem = async (itemData) => {
    const now = new Date().toISOString();
    if (editingItem) {
      const newItems = items.map(item => 
        item.id === editingItem.id ? { ...itemData, id: item.id, dateAdded: item.dateAdded, dateUpdated: now } : item
      );
      await saveItems(newItems);
    } else {
      const newItem = { ...itemData, id: Date.now().toString(), dateAdded: now, dateUpdated: now };
      await saveItems([newItem, ...items]);
    }
    setShowAddForm(false);
    setEditingItem(null);
  };

  const deleteItem = async (itemId) => {
    const newItems = items.filter(item => item.id !== itemId);
    await saveItems(newItems);
    setDeleteConfirm(null);
  };

  const updateProgress = async (itemId, change) => {
    const newItems = items.map(item => {
      if (item.id === itemId) {
        const newProgress = Math.max(0, Math.min((item.currentProgress || 0) + change, item.totalUnits || 0));
        return { ...item, currentProgress: newProgress };
      }
      return item;
    });
    await saveItems(newItems);
  };

  const downloadBackup = async () => {
    const backup = {
      version: 2,
      exportedAt: new Date().toISOString(),
      profiles,
      items: {},
      sections: {},
      goals: {},
      backgrounds: {},
      subscriptions: {},
      diaries: {},
      friends: {},
    };

    try {
      for (const profile of profiles) {
        const pid = profile.id;
        const safeGet = async (key) => {
          try { const r = await window.storage.get(key); return r ? r.value : null; } catch { return null; }
        };

        // Items
        const itemsRaw = await safeGet(`sunkissed-shelves-items-${pid}`);
        backup.items[pid] = itemsRaw ? JSON.parse(itemsRaw) : [];

        // Sections
        const sectionsRaw = await safeGet(`sunkissed-shelves-sections-${pid}`);
        if (sectionsRaw) backup.sections[pid] = JSON.parse(sectionsRaw);

        // Yearly goal
        const goalRaw = await safeGet(`sunkissed-shelves-goal-${pid}`);
        if (goalRaw) backup.goals[pid] = JSON.parse(goalRaw);

        // Custom background
        const bgRaw = await safeGet(`sunkissed-shelves-background-${pid}`);
        if (bgRaw) backup.backgrounds[pid] = bgRaw;

        // Subscription
        const subRaw = await safeGet(`sunkissed-shelves-subscribed-${pid}`);
        if (subRaw) backup.subscriptions[pid] = subRaw;

        // Story Diaries entries
        const diaryRaw = await safeGet(`story-diaries-${pid}`);
        if (diaryRaw) backup.diaries[pid] = JSON.parse(diaryRaw);

        // Friends list
        const friendsRaw = await safeGet(`sunkissed-shelves-friends-${pid}`);
        if (friendsRaw) backup.friends[pid] = JSON.parse(friendsRaw);
      }

      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sunkissed-shelves-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Backup error:', error);
      alert('Failed to create backup. Please try again.');
    }
  };

  const restoreBackup = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const backup = JSON.parse(e.target.result);

        if (!backup.profiles || !Array.isArray(backup.profiles)) {
          alert('Invalid backup file. Please use a valid Sun-kissed Shelves backup.');
          return;
        }

        // ── KEY FIX: map old profile IDs to current user's ID ──────────────
        // Old backups used timestamp IDs, new accounts use Supabase user IDs.
        // We take the FIRST profile from the backup and map all its data to
        // the currently logged-in profile ID so everything loads correctly.
        const currentId = currentProfile?.id;
        const oldId = backup.profiles[0]?.id;
        const needsRemap = currentId && oldId && currentId !== oldId;

        const remapId = (id) => (needsRemap && id === oldId) ? currentId : id;

        // Remap profile IDs
        const remappedProfiles = backup.profiles.map(p => ({
          ...p,
          id: remapId(p.id),
        }));

        await saveProfiles(remappedProfiles);

        // Collect all data, remapping old ID to new ID
        const allItems = {};
        const allSections = {};
        const allGoals = {};
        const allBackgrounds = {};
        const allSubscriptions = {};
        const allDiaries = {};
        const allFriends = {};

        for (const profile of backup.profiles) {
          const oldPid = profile.id;
          const newPid = remapId(oldPid);

          if (backup.items?.[oldPid]) allItems[newPid] = backup.items[oldPid];
          if (backup.sections?.[oldPid]) allSections[newPid] = backup.sections[oldPid];
          if (backup.goals?.[oldPid]) allGoals[newPid] = backup.goals[oldPid];
          if (backup.backgrounds?.[oldPid]) allBackgrounds[newPid] = backup.backgrounds[oldPid];
          if (backup.subscriptions?.[oldPid]) allSubscriptions[newPid] = backup.subscriptions[oldPid];
          if (backup.diaries?.[oldPid]) allDiaries[newPid] = backup.diaries[oldPid];
          if (backup.friends?.[oldPid]) allFriends[newPid] = backup.friends[oldPid];
        }

        // ── Save directly to Supabase under current user ID so data persists ──
        if (_currentUser) {
          const entries = [];
          if (allItems[currentId]) entries.push({ key: `sunkissed-shelves-items-${currentId}`, value: JSON.stringify(allItems[currentId]) });
          if (allSections[currentId]) entries.push({ key: `sunkissed-shelves-sections-${currentId}`, value: JSON.stringify(allSections[currentId]) });
          if (allGoals[currentId]) entries.push({ key: `sunkissed-shelves-goal-${currentId}`, value: JSON.stringify(allGoals[currentId]) });
          if (allBackgrounds[currentId]) entries.push({ key: `sunkissed-shelves-background-${currentId}`, value: allBackgrounds[currentId] });
          if (allSubscriptions[currentId]) entries.push({ key: `sunkissed-shelves-subscribed-${currentId}`, value: allSubscriptions[currentId] });
          if (allDiaries[currentId]) entries.push({ key: `story-diaries-${currentId}`, value: JSON.stringify(allDiaries[currentId]) });
          if (allFriends[currentId]) entries.push({ key: `sunkissed-shelves-friends-${currentId}`, value: JSON.stringify(allFriends[currentId]) });
          entries.push({ key: 'sunkissed-shelves-profiles', value: JSON.stringify(remappedProfiles) });
          if (entries.length > 0) await _db.bulkSave(_currentUser.id, entries);
        }

        // Also save to localStorage as fallback
        for (const [pid, val] of Object.entries(allItems)) localStorage.setItem(`sn:sunkissed-shelves-items-${pid}`, JSON.stringify(val));
        for (const [pid, val] of Object.entries(allSections)) localStorage.setItem(`sn:sunkissed-shelves-sections-${pid}`, JSON.stringify(val));
        for (const [pid, val] of Object.entries(allGoals)) localStorage.setItem(`sn:sunkissed-shelves-goal-${pid}`, JSON.stringify(val));
        for (const [pid, val] of Object.entries(allBackgrounds)) localStorage.setItem(`sn:sunkissed-shelves-background-${pid}`, val);
        for (const [pid, val] of Object.entries(allSubscriptions)) localStorage.setItem(`sn:sunkissed-shelves-subscribed-${pid}`, val);
        for (const [pid, val] of Object.entries(allDiaries)) localStorage.setItem(`sn:story-diaries-${pid}`, JSON.stringify(val));
        for (const [pid, val] of Object.entries(allFriends)) localStorage.setItem(`sn:sunkissed-shelves-friends-${pid}`, JSON.stringify(val));

        // ── Immediately update app state so changes show up without reload ──
        if (currentId && allItems[currentId]) setItems(allItems[currentId]);
        if (currentId && allSections[currentId]) setSections(allSections[currentId]);
        if (currentId && allGoals[currentId]) setYearlyGoal(allGoals[currentId]);
        if (currentId && allBackgrounds[currentId]) setCustomBackground(allBackgrounds[currentId]);
        if (currentId && allFriends[currentId]) setFriends(allFriends[currentId]);
        if (currentId && allSubscriptions[currentId]) setIsSubscribed(allSubscriptions[currentId] === 'true');

        alert('Restored successfully! Welcome back 🎉');
      } catch (error) {
        console.error('Restore error:', error);
        alert('Failed to restore backup. Please check the file and try again.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (item.author && item.author.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = filterType === 'all' || item.type === filterType;
    const matchesSection = currentSection === 'all' || (item.sections || []).includes(currentSection);
    const matchesStarred = !showStarredOnly || item.starred;
    return matchesSearch && matchesFilter && matchesSection && matchesStarred;
  }).sort((a, b) => {
    switch(sortBy) {
      case 'dateAdded-desc':
        return new Date(b.dateAdded) - new Date(a.dateAdded);
      case 'dateAdded-asc':
        return new Date(a.dateAdded) - new Date(b.dateAdded);
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'title-desc':
        return b.title.localeCompare(a.title);
      case 'rating-desc':
        return (b.rating || 0) - (a.rating || 0);
      case 'rating-asc':
        return (a.rating || 0) - (b.rating || 0);
      default:
        return 0;
    }
  });

  const getTopRated = (type) => {
    const typeItems = items.filter(item => item.type === type && item.rating > 0);
    if (typeItems.length === 0) return null;
    return typeItems.reduce((max, item) => item.rating > max.rating ? item : max);
  };

  const getCounts = () => ({
    all: items.length,
    books: items.filter(i => i.type === 'books').length,
    movies: items.filter(i => i.type === 'movies').length,
    tv: items.filter(i => i.type === 'tv').length,
    music: items.filter(i => i.type === 'music').length,
  });

  if (authLoading || isLoading) {
    return <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">🌸</div>
        <div className="text-2xl text-pink-600 font-semibold">Loading Sun-kissed Shelves...</div>
      </div>
    </div>;
  }

  if (!authUser) {
    return <AuthScreen onAuth={async (user) => {
      setAuthUser(user);
      setIsLoading(true);
      await loadProfiles();
      setIsLoading(false);
    }} />;
  }

  if (!currentProfile) {
    return <WelcomeScreen onCreateProfile={createProfile} authUser={authUser} />;
  }

  const scheme = getScheme(currentProfile.colorScheme || 'sunkissed');

  return (
    <div className="min-h-screen flex" style={{ background: customBackground ? `url(${customBackground}) center/cover fixed` : scheme.bg }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: scheme.sidebar, borderRight: `1px solid ${scheme.sidebarBorder}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '24px 20px 16px', borderBottom: `1px solid ${scheme.sidebarBorder}` }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, color: scheme.sidebarText, lineHeight: 1.2 }}>Sun-kissed Shelves</div>
          <div style={{ fontSize: 11, color: scheme.sidebarTextMuted, letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>Hey {currentProfile.name}!</div>
        </div>

        <nav style={{ flex: 1, padding: '0 12px', overflowY: 'auto' }}>
          <div style={{ marginBottom: 20, paddingTop: 16 }}>
            <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', color: scheme.sidebarTextMuted, padding: '0 8px', marginBottom: 6 }}>Library</div>
            {[
              { label: '📚 All Stories', value: 'all', count: getCounts().all },
              { label: '📖 Books', value: 'books', count: getCounts().books },
              { label: '🎬 Movies', value: 'movies', count: getCounts().movies },
              { label: '📺 TV Shows', value: 'tv', count: getCounts().tv },
              { label: '🎵 Music', value: 'music', count: getCounts().music },
            ].map(({ label, value, count }) => (
              <button key={value} onClick={() => setFilterType(value)}
                style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13, fontWeight: filterType === value ? 500 : 400, background: filterType === value ? scheme.sidebarActive : 'transparent', color: filterType === value ? scheme.sidebarActiveText : scheme.sidebarText }}>
                <span>{label}</span>
                <span style={{ fontSize: 10, background: scheme.badge, color: scheme.badgeText, borderRadius: 10, padding: '1px 6px' }}>{count}</span>
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px', marginBottom: 6 }}>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', color: scheme.sidebarTextMuted }}>Sections</div>
              <button onClick={() => setShowSectionForm(true)} style={{ fontSize: 11, color: scheme.accent, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>+ New</button>
            </div>
            <button onClick={() => setCurrentSection('all')}
              style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, fontSize: 13, fontWeight: currentSection === 'all' ? 500 : 400, background: currentSection === 'all' ? scheme.sidebarActive : 'transparent', color: currentSection === 'all' ? scheme.sidebarActiveText : scheme.sidebarText }}>
              All Items
            </button>
            {sections.map(section => {
              const sectionCount = items.filter(item => (item.sections || []).includes(section.id)).length;
              return (
                <button key={section.id} onClick={() => setCurrentSection(section.id)}
                  style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: currentSection === section.id ? 500 : 400, background: currentSection === section.id ? scheme.sidebarActive : 'transparent', color: currentSection === section.id ? scheme.sidebarActiveText : scheme.sidebarText }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: section.color, display: 'inline-block', flexShrink: 0 }}></span>
                    {section.name} ({sectionCount})
                  </span>
                  <button onClick={(e) => { e.stopPropagation(); if (confirm(`Delete section "${section.name}"?`)) deleteSection(section.id); }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e53935', fontSize: 12, opacity: 0.6, padding: 2 }}>✕</button>
                </button>
              );
            })}
          </div>

          <div className="mb-6">
            <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: scheme.sidebarTextMuted, padding: "0 8px", marginBottom: 6 }}>Discover</div>
            <RecommendationsSidebar items={items} onEdit={(item) => { setEditingItem(item); setShowAddForm(true); }} colorScheme={currentProfile.colorScheme || 'sunkissed'} />
          </div>

          <div className="mb-6">
            <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: scheme.sidebarTextMuted, padding: "0 8px", marginBottom: 6 }}>Journal</div>
            <button onClick={() => setActiveView(activeView === 'diaries' ? 'library' : 'diaries')}
              style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, fontSize: 13, fontWeight: activeView === 'diaries' ? 500 : 400, background: activeView === 'diaries' ? scheme.sidebarActive : 'transparent', color: activeView === 'diaries' ? scheme.sidebarActiveText : scheme.sidebarText }}>
              📖 Story Diaries
            </button>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px', marginBottom: 6 }}>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', color: scheme.sidebarTextMuted }}>Friends</div>
              <button onClick={() => setShowFriendsModal(true)} style={{ fontSize: 11, color: scheme.accent, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                + Add
                {friendRequests.length > 0 && <span style={{ background: '#e53935', color: '#fff', fontSize: 9, borderRadius: 10, padding: '1px 5px' }}>{friendRequests.length}</span>}
              </button>
            </div>
            <button onClick={() => setShowFriendsModal(true)}
              style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, fontSize: 13, background: 'transparent', color: scheme.sidebarText, display: 'flex', alignItems: 'center', gap: 6 }}>
              🪪 My Friend Code
              {friendRequests.length > 0 && <span style={{ background: '#e53935', color: '#fff', fontSize: 9, borderRadius: 10, padding: '1px 6px', marginLeft: 'auto' }}>{friendRequests.length} new</span>}
            </button>
            {friends.map(friend => (
              <button key={friend.id}
                onClick={async () => {
                  const data = await loadFriendData(friend.id);
                  if (data) { setViewingFriend({ ...friend, ...data }); setActiveView('friend'); }
                  else alert("Couldn't load your friend's shelf. Ask them to open their Sun-kissed Shelves first!");
                }}
                style={{ width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, fontWeight: activeView === 'friend' && viewingFriend?.id === friend.id ? 500 : 400, background: activeView === 'friend' && viewingFriend?.id === friend.id ? scheme.sidebarActive : 'transparent', color: scheme.sidebarText }}>
                <span style={{ width: 24, height: 24, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{friend.name[0].toUpperCase()}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{friend.name}</span>
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 8, padding: '0 4px' }}>
            <button onClick={() => { setActiveView(activeView === 'messages' ? 'library' : 'messages'); setUnreadMessages(0); }}
              style={{ width: '100%', background: activeView === 'messages' ? scheme.sidebarActive : 'transparent', border: `1px solid ${activeView === 'messages' ? scheme.sidebarBorder : 'transparent'}`, borderRadius: 10, padding: '8px 14px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: scheme.sidebarActiveText }}>💬 Messages</div>
                <div style={{ fontSize: 10, color: scheme.sidebarTextMuted, marginTop: 1 }}>Notes with friends</div>
              </div>
              {unreadMessages > 0 && <span style={{ background: '#e53935', color: '#fff', fontSize: 9, borderRadius: 10, padding: '2px 7px', fontWeight: 700 }}>{unreadMessages}</span>}
            </button>
          </div>

          <div style={{ marginBottom: 16, padding: '0 4px' }}>
            <button onClick={() => setActiveView(activeView === 'society' ? 'library' : 'society')}
              style={{ width: '100%', background: activeView === 'society' ? scheme.sidebarActive : scheme.sidebarBorder, border: `1px solid ${scheme.sidebarBorder}`, borderRadius: 10, padding: '10px 14px', cursor: 'pointer', textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: scheme.sidebarActiveText }}>{scheme.societyEmoji} {scheme.societyName}</div>
              <div style={{ fontSize: 10, color: scheme.sidebarTextMuted, marginTop: 1 }}>Your cozy book clubs</div>
            </button>
          </div>

          {!isSubscribed && (
            <div className="mb-6 px-2">
              <button onClick={() => setShowMagazineModal(true)}
                style={{ width: '100%', background: scheme.accent, color: scheme.accentText, border: 'none', borderRadius: 10, padding: '12px 14px', cursor: 'pointer', textAlign: 'left' }}>
                <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>📰 Sunkissed Magazine</p>
                <p style={{ fontSize: 11, opacity: 0.9 }}>Subscribe for monthly picks!</p>
              </button>
            </div>
          )}

          {isSubscribed && (
            <div className="mb-6 px-2">
              <div className="bg-white bg-opacity-90 rounded-xl p-4 shadow-lg border-2 border-green-400">
                <p className="font-bold text-sm text-gray-800 mb-1">✅ Exclusive Nook Member</p>
                <p className="text-xs text-gray-600">Weekly magazine to your inbox</p>
              </div>
              <button
                onClick={() => setActiveView(activeView === 'newsletter' ? 'library' : 'newsletter')}
                className={`w-full text-left px-3 py-2 rounded-lg mt-2 transition font-medium text-sm ${
                  activeView === 'newsletter' ? 'bg-white shadow-sm' : 'hover:bg-white hover:bg-opacity-50'
                }`}
              >
                📰 View Newsletter
              </button>
            </div>
          )}
        </nav>

        <div style={{ padding: 12, borderTop: `1px solid ${scheme.sidebarBorder}` }}>
          <button onClick={() => setShowBackgroundModal(true)}
            style={{ width: '100%', background: scheme.sidebarActive, color: scheme.sidebarActiveText, border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer', fontSize: 12, fontWeight: 500, marginBottom: 8 }}>
            🎨 {customBackground ? 'Change' : 'Add'} Background
          </button>
          <div className="flex gap-2">
            <button onClick={downloadBackup} className="flex-1 p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition flex flex-col items-center gap-0.5" title="Download backup to restore on another browser">
              <Download className="w-4 h-4" />
              <span className="text-xs text-gray-500">Backup</span>
            </button>
            <label className="flex-1 p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition cursor-pointer flex flex-col items-center gap-0.5" title="Restore from a backup file">
              <Upload className="w-4 h-4" />
              <span className="text-xs text-gray-500">Restore</span>
              <input type="file" accept=".json" onChange={restoreBackup} className="hidden" />
            </label>
            <button onClick={() => setShowProfileSelector(true)} className="flex-1 p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition flex flex-col items-center gap-0.5" title="Profiles">
              <User className="w-4 h-4" />
              <span className="text-xs text-gray-500">Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {activeView === 'diaries' ? (
          <StoryDiaries profileId={currentProfile.id} colorScheme={currentProfile.colorScheme || 'sunkissed'} items={items} />
        ) : activeView === 'friend' && viewingFriend ? (
          <FriendNookView friend={viewingFriend} onBack={() => { setActiveView('library'); setViewingFriend(null); }} onRemove={async () => { await removeFriend(viewingFriend.id); setActiveView('library'); setViewingFriend(null); }} />
        ) : activeView === 'messages' ? (
          <MessagesView
            currentProfile={currentProfile}
            friends={friends}
            scheme={scheme}
            onBack={() => setActiveView('library')}
          />
        ) : activeView === 'society' ? (
          <SunkissedSocietyView
            currentProfile={currentProfile}
            friends={friends}
            scheme={scheme}
            onBack={() => setActiveView('library')}
          />
        ) : activeView === 'newsletter' ? (
          <NewsletterView profileName={currentProfile.name} items={items} onBack={() => setActiveView('library')} colorScheme={currentProfile.colorScheme || 'sunkissed'} />
        ) : (
        <div className="max-w-7xl mx-auto p-8">
          {/* Yearly Goal Card */}
          {yearlyGoal && (
            <div className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-800">{yearlyGoal.year} Reading Goal</h3>
                <button onClick={() => setShowGoalsModal(true)} className="text-sm text-pink-600 hover:text-pink-700">Edit</button>
              </div>
              <p className="text-sm text-gray-600 mb-2">{items.filter(i => i.type === 'books' && new Date(i.dateAdded).getFullYear() === yearlyGoal.year).length} / {yearlyGoal.target} books read</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-pink-500 to-purple-500 h-3 rounded-full transition-all" 
                  style={{ width: `${Math.min((items.filter(i => i.type === 'books' && new Date(i.dateAdded).getFullYear() === yearlyGoal.year).length / yearlyGoal.target) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}

          {!yearlyGoal && (
            <button 
              onClick={() => setShowGoalsModal(true)}
              className="mb-6 w-full bg-white bg-opacity-90 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition text-left"
            >
              <p className="text-lg font-bold text-gray-800">📚 Set a Yearly Reading Goal</p>
              <p className="text-sm text-gray-600">Track your progress throughout the year!</p>
            </button>
          )}

          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white bg-opacity-90"
              />
            </div>
          </div>

          {/* Controls Row */}
          <div className="mb-6 flex gap-3 flex-wrap items-center">
            <button
              onClick={() => { setEditingItem(null); setShowAddForm(true); }}
              className="text-white px-6 py-3 rounded-lg hover:shadow-lg transition flex items-center gap-2 font-medium text-lg"
              style={{ backgroundColor: (getScheme(currentProfile.colorScheme || 'sunkissed').colors)[0] }}
            >
              <Plus className="w-5 h-5" /> Add Story
            </button>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white bg-opacity-90"
            >
              <option value="dateAdded-desc">Newest First</option>
              <option value="dateAdded-asc">Oldest First</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="rating-asc">Lowest Rated</option>
            </select>

            <button
              onClick={() => setShowStarredOnly(!showStarredOnly)}
              className={`px-4 py-2 rounded-lg transition ${
                showStarredOnly 
                  ? 'bg-yellow-400 text-gray-800 font-medium' 
                  : 'bg-white bg-opacity-90 border border-gray-300 text-gray-700'
              }`}
            >
              ⭐ {showStarredOnly ? 'Showing Favorites' : 'Show Favorites'}
            </button>
          </div>
          
          <p className="text-gray-500 text-sm mb-6">Start building your collection! Every story matters 🌟</p>

          {/* Top Rated Section */}
          <TopRatedSection items={items} onEdit={(item) => { setEditingItem(item); setShowAddForm(true); }} colorScheme={currentProfile.colorScheme || 'sunkissed'} />

          {/* Collection */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {filterType === 'all' ? 'Your Collection' : 
               filterType === 'books' ? 'Books' :
               filterType === 'movies' ? 'Movies' :
               filterType === 'tv' ? 'TV Shows' : 'Music'}
              <span className="text-lg font-normal text-gray-500 ml-2">
                ({filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'})
              </span>
            </h2>
            
            {filteredItems.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No stories found. Start adding your favorites! 📖</p>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Group items into shelves of 6-8 items each */}
                {Array.from({ length: Math.ceil(filteredItems.length / 7) }, (_, shelfIndex) => {
                  const shelfItems = filteredItems.slice(shelfIndex * 7, (shelfIndex + 1) * 7);
                  return (
                    <div key={shelfIndex} className="relative">
                      {/* Shelf */}
                      <div className="flex items-end gap-1 pb-2 min-h-[280px]">
                        {shelfItems.map(item => (
                          <ItemCard
                            key={item.id}
                            item={item}
                            onEdit={() => { setEditingItem(item); setShowAddForm(true); }}
                            onDelete={() => setDeleteConfirm(item.id)}
                            onProgressChange={(change) => updateProgress(item.id, change)}
                            colorScheme={currentProfile.colorScheme || 'sunkissed'}
                            sections={sections}
                            onToggleSection={toggleItemSection}
                            onToggleStar={toggleStarred}
                            shelfView={true}
                          />
                        ))}
                      </div>
                      {/* Shelf board */}
                      <div className="h-3 bg-gradient-to-b from-amber-700 to-amber-900 rounded-sm shadow-md"></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        )}
      </div>

      {/* Modals */}
      {showAddForm && <AddEditForm item={editingItem} onSave={addOrUpdateItem} onClose={() => { setShowAddForm(false); setEditingItem(null); }} sections={sections} />}
      {showProfileSelector && <ProfileSelector profiles={profiles} currentProfile={currentProfile} onSwitch={switchProfile} onDelete={deleteProfile} onCreate={createProfile} onUpdateColorScheme={updateProfileColorScheme} onClose={() => setShowProfileSelector(false)} />}
      {deleteConfirm && <DeleteConfirmDialog onConfirm={() => deleteItem(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
      {showSectionForm && <SectionForm onSave={addSection} onClose={() => setShowSectionForm(false)} colorScheme={currentProfile.colorScheme || 'sunkissed'} />}
      {showGoalsModal && <GoalsModal yearlyGoal={yearlyGoal} onSave={saveYearlyGoal} onClose={() => setShowGoalsModal(false)} />}
      {showBackgroundModal && <BackgroundModal currentBackground={customBackground} onSave={saveCustomBackground} onClose={() => setShowBackgroundModal(false)} />}
      {showMagazineModal && <MagazineModal onSubscribe={saveSubscription} onClose={() => setShowMagazineModal(false)} />}
      {/* Friend Request Popup */}
      {showFriendRequestPopup && friendRequests.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">👋</div>
              <h2 className="text-xl font-bold text-gray-800">Friend {friendRequests.length === 1 ? 'Request' : 'Requests'}!</h2>
              <p className="text-gray-500 text-sm mt-1">Someone wants to be your Sun-kissed Shelves friend</p>
            </div>
            <div className="space-y-3 mb-4">
              {friendRequests.map(req => (
                <div key={req.id} className="flex items-center justify-between bg-pink-50 rounded-xl p-3">
                  <div>
                    <p className="font-semibold text-gray-800">{req.from_name}</p>
                    <p className="text-xs text-gray-500">wants to be your friend 🌸</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => acceptFriendRequest(req)}
                      className="bg-pink-500 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-pink-600 transition font-semibold"
                    >Accept</button>
                    <button
                      onClick={() => declineFriendRequest(req)}
                      className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-lg hover:bg-gray-200 transition"
                    >Decline</button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowFriendRequestPopup(false)}
              className="w-full text-sm text-gray-400 hover:text-gray-600"
            >Maybe later</button>
          </div>
        </div>
      )}

      {showFriendsModal && <FriendsModal currentProfile={currentProfile} friends={friends} onAddFriend={addFriendByCode} onRemoveFriend={removeFriend} onClose={() => setShowFriendsModal(false)} />}
    </div>
  );
}


// ─── NEWSLETTER VIEW ─────────────────────────────────────────────────────────

const LOGO_SRC = "data:image/png;base64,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";

function NewsletterView({ profileName, items, onBack, colorScheme }) {
  const scheme = getScheme(colorScheme || 'sunkissed');
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  const topBooks  = [...items].filter(i => i.type === 'books'  && i.rating > 0).sort((a,b) => b.rating - a.rating).slice(0,1);
  const topMovies = [...items].filter(i => i.type === 'movies' && i.rating > 0).sort((a,b) => b.rating - a.rating).slice(0,1);
  const topTV     = [...items].filter(i => i.type === 'tv'     && i.rating > 0).sort((a,b) => b.rating - a.rating).slice(0,1);
  const topMusic  = [...items].filter(i => i.type === 'music'  && i.rating > 0).sort((a,b) => b.rating - a.rating).slice(0,1);
  const recentItems = [...items].sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded)).slice(0,3);
  const topMediaType = (() => {
    const counts = { books: items.filter(i=>i.type==='books').length, movies: items.filter(i=>i.type==='movies').length, tv: items.filter(i=>i.type==='tv').length, music: items.filter(i=>i.type==='music').length };
    return Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];
  })();
  const typeLabels = { books: 'Books 📚', movies: 'Movies 🎬', tv: 'TV Shows 📺', music: 'Music 🎵' };

  const creators = [
    { role: 'Author of the Month', name: 'Emily Henry', note: 'Beach Read, Happy Place, People We Meet on Vacation', emoji: '✍️' },
    { role: 'Actor of the Month', name: 'Zendaya', note: 'Challengers, Euphoria, Dune', emoji: '🎬' },
    { role: 'Director of the Month', name: 'Greta Gerwig', note: 'Barbie, Lady Bird, Little Women', emoji: '🎥' },
    { role: 'Singer of the Month', name: 'Sabrina Carpenter', note: 'Short n\'Sweet, Emails I Can\'t Send, Singular', emoji: '🎵' },
  ];

  const spineColors = ['#f06292','#fdd835','#f48fb1','#fbc02d','#e91e63','#fff176','#f50057','#fce4ec'];

  return (
    <div style={{ fontFamily: 'Georgia, serif', backgroundColor: '#fdf6ee', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: 620, margin: '0 auto', backgroundColor: '#fffdf7', borderRadius: 16, overflow: 'hidden', border: '1px solid #fce4ec' }}>

        {/* Back */}
        <div style={{ padding: '10px 20px', background: '#fce4ec', display: 'flex' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c2185b', fontWeight: 700, fontSize: 12, letterSpacing: 1, fontFamily: 'sans-serif' }}>← Back to Library</button>
        </div>

        {/* Header banner */}
        <div style={{ background: '#fce4ec', textAlign: 'center', padding: '18px 20px 14px', borderBottom: '2px solid #f48fb1' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase', color: '#c2185b', marginBottom: 4, fontFamily: 'sans-serif' }}>☀️ {currentMonth} Edition</div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase', color: '#880e4f', fontFamily: 'sans-serif' }}>Sun-kissed Shelves Monthly Newsletter</div>
        </div>

        {/* Book spine hero */}
        <div style={{ width: '100%', height: 155, background: '#fff9e6', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 5, padding: '0 10px', overflow: 'hidden', borderBottom: '3px solid #fdd835' }}>
          {[
            { t: 'BOOK LOVERS', h: 138, c: '#f06292' }, { t: 'BEACH READ', h: 122, c: '#fdd835' },
            { t: 'FUNNY STORY', h: 146, c: '#f48fb1' }, { t: 'SEVEN HUSBANDS', h: 116, c: '#fbc02d' },
            { t: topBooks[0]?.title || 'YOUR PICK', h: 140, c: '#e91e63' },
            { t: topTV[0]?.title || 'NOW WATCHING', h: 128, c: '#fff176' },
            { t: topMovies[0]?.title || 'FAVORITE FILM', h: 134, c: '#f50057' },
            { t: topMusic[0]?.title || 'ON REPEAT', h: 120, c: '#fce4ec' },
          ].map((b, i) => (
            <div key={i} style={{ width: 54, height: b.h, background: b.c, borderRadius: '3px 1px 1px 3px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, flexShrink: 0 }}>
              <span style={{ fontSize: 7, fontWeight: 700, color: i===7?'#c2185b':'rgba(255,255,255,0.92)', writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: 0.5, lineHeight: 1.2, maxHeight: 88, overflow: 'hidden', fontFamily: 'sans-serif' }}>{b.t}</span>
            </div>
          ))}
        </div>

        {/* Welcome */}
        <div style={{ background: '#fce4ec', padding: '32px 36px 28px' }}>
          <div style={{ textAlign: 'center', fontSize: 10, letterSpacing: 4, textTransform: 'uppercase', color: '#e91e63', marginBottom: 6, fontFamily: 'sans-serif' }}>Welcome to our</div>
          <div style={{ textAlign: 'center', fontSize: 30, color: '#880e4f', marginBottom: 22 }}>Monthly Newsletter</div>
          <div style={{ display: 'flex', gap: 22, alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: 140, height: 140, borderRadius: '50%', background: '#fff', border: '2px solid #f48fb1', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <img src={LOGO_SRC} alt="Sun-kissed Shelves" style={{ width: 130, height: 130, objectFit: 'contain' }} />
              </div>
            </div>
            <div style={{ flex: 1, fontFamily: 'sans-serif' }}>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: '#880e4f', marginBottom: 12 }}>
                Welcome back, <strong>{profileName}</strong>! 🌸 Here is your personalized Sun-kissed Shelves newsletter — filled with your recent picks, top creators of the month, and your stats.
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: '#880e4f' }}>
                You have <strong>{items.length}</strong> stories in your collection and your number one form of media has been <strong>{topMediaType ? typeLabels[topMediaType[0]] : 'books'}</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* What's inside */}
        <div style={{ background: '#fffdf7', padding: '18px 36px', display: 'flex', alignItems: 'flex-start', gap: 14, borderTop: '1px solid #fde68a', borderBottom: '1px solid #fde68a' }}>
          <span style={{ fontSize: 20, color: '#f06292', marginTop: 2 }}>↓</span>
          <div style={{ fontFamily: 'sans-serif' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#880e4f', marginBottom: 3 }}>In this newsletter you will find:</div>
            <div style={{ fontSize: 12, color: '#f48fb1', lineHeight: 1.6 }}>Latest picks · Creators of the month · Your most recent likes · All-time favorites · Top recommendations. Keep Reading!</div>
          </div>
        </div>

        {/* Nav pills */}
        <div style={{ background: '#fce4ec', display: 'flex' }}>
          {['📚 Books', '🎬 Movies', '📺 TV Shows', '🎵 Music', '👯 Friends'].map((label, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#c2185b', padding: '12px 4px', borderRight: i < 4 ? '1px solid #f48fb1' : 'none', fontFamily: 'sans-serif' }}>{label}</div>
          ))}
        </div>

        {/* Most Recent Likes */}
        {recentItems.length > 0 && (
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #fde68a' }}>
            <div style={{ flex: 1, padding: '28px 28px 28px 36px', background: '#fffdf7' }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 8, fontFamily: 'sans-serif' }}>What have you liked recently?</div>
              <div style={{ fontSize: 22, color: '#880e4f', marginBottom: 16 }}>Your Most Recent Likes</div>
              {recentItems.map((item, i) => (
                <div key={item.id} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < recentItems.length-1 ? '1px solid #fde68a' : 'none' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: spineColors[i % spineColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                    {item.type==='books'?'📚':item.type==='movies'?'🎬':item.type==='tv'?'📺':'🎵'}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#880e4f' }}>{item.title}</div>
                    {item.author && <div style={{ fontSize: 11, color: '#f48fb1', fontFamily: 'sans-serif' }}>{item.author}</div>}
                    {item.rating > 0 && <div style={{ fontSize: 11, color: '#fdd835', fontFamily: 'sans-serif' }}>{'★'.repeat(item.rating)}</div>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ width: 1, background: '#fde68a' }}></div>
            <div style={{ flex: 1, padding: '28px 36px 28px 28px', background: '#fff9e6' }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 8, fontFamily: 'sans-serif' }}>Go ahead, find out...</div>
              <div style={{ fontSize: 22, color: '#880e4f', marginBottom: 12 }}>Your Number One Form of Media Has Been...</div>
              {topMediaType && (
                <div style={{ background: '#fce4ec', borderRadius: 12, padding: 16, textAlign: 'center' }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{topMediaType[0]==='books'?'📚':topMediaType[0]==='movies'?'🎬':topMediaType[0]==='tv'?'📺':'🎵'}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#880e4f' }}>{typeLabels[topMediaType[0]]}</div>
                  <div style={{ fontSize: 12, color: '#f48fb1', marginTop: 4, fontFamily: 'sans-serif' }}>{topMediaType[1]} items in your collection</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* All-Time Favorites */}
        <div style={{ padding: '28px 36px', background: '#fce4ec', borderBottom: '1px solid #fde68a' }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 8, fontFamily: 'sans-serif' }}>What have been your ride-or-dies?</div>
          <div style={{ fontSize: 22, color: '#880e4f', marginBottom: 18 }}>Your All-Time Favorites</div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { emoji: '📚', cat: 'Book', item: topBooks[0], bg: '#fff9e6' },
              { emoji: '🎬', cat: 'Movie', item: topMovies[0], bg: '#fffdf7' },
              { emoji: '📺', cat: 'Show', item: topTV[0], bg: '#fff9e6' },
              { emoji: '🎵', cat: 'Music', item: topMusic[0], bg: '#fffdf7' },
            ].map(({ emoji, cat, item, bg }, i) => (
              <div key={i} style={{ flex: 1, background: bg, borderRadius: 10, overflow: 'hidden', border: '0.5px solid #fde68a' }}>
                <div style={{ height: 70, background: spineColors[i*2], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{emoji}</div>
                <div style={{ padding: 10 }}>
                  <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#f06292', marginBottom: 3, fontFamily: 'sans-serif' }}>{cat}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#880e4f', lineHeight: 1.3 }}>{item ? item.title : 'Add rated items!'}</div>
                  {item?.rating > 0 && <div style={{ fontSize: 10, color: '#fdd835', marginTop: 3 }}>{'★'.repeat(item.rating)}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Creators of the Month */}
        <div style={{ padding: '28px 36px', background: '#fffdf7', borderBottom: '1px solid #fde68a' }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 8, fontFamily: 'sans-serif' }}>Sun-kissed Shelves</div>
          <div style={{ fontSize: 22, color: '#880e4f', marginBottom: 18 }}>Creators of the Month are...</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {creators.map((c, i) => (
              <div key={i} style={{ background: i%2===0?'#fce4ec':'#fff9e6', borderRadius: 10, padding: 14, border: '0.5px solid #fde68a' }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#f06292', marginBottom: 4, fontFamily: 'sans-serif' }}>{c.role}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#880e4f', marginBottom: 4 }}>{c.emoji} {c.name}</div>
                <div style={{ fontSize: 10, color: '#f48fb1', fontFamily: 'sans-serif', fontStyle: 'italic' }}>{c.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Recommendations */}
        <div style={{ padding: '28px 36px', background: '#fce4ec', borderBottom: '1px solid #fde68a' }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 8, fontFamily: 'sans-serif' }}>What media should you consume now?</div>
          <div style={{ fontSize: 22, color: '#880e4f', marginBottom: 6 }}>Top Recommendations For You</div>
          <div style={{ fontSize: 13, color: '#c2185b', lineHeight: 1.75, marginBottom: 12, fontFamily: 'sans-serif' }}>
            Based on your collection and the creators of the month, here are some things to check out next. Your taste is impeccable — keep it up! 🌸
          </div>
          <div style={{ background: '#fffdf7', borderRadius: 10, padding: 14, border: '0.5px solid #fde68a' }}>
            <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: '#880e4f', lineHeight: 1.8 }}>
              {topBooks[0] && <div>📚 If you loved <strong>{topBooks[0].title}</strong>, try <em>Icebreaker</em> by Hannah Grace</div>}
              {topMovies[0] && <div>🎬 Since you liked <strong>{topMovies[0].title}</strong>, watch <em>The Substance</em></div>}
              {topTV[0] && <div>📺 Fans of <strong>{topTV[0].title}</strong> will love <em>Nobody Wants This</em></div>}
              {items.length === 0 && <div>Add some rated items to get personalized recommendations! 🌸</div>}
            </div>
          </div>
        </div>

        {/* Find Out More */}
        <div style={{ padding: '28px 36px', background: '#fffdf7', borderBottom: '1px solid #fde68a', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          <div style={{ width: 100, height: 100, borderRadius: 10, background: '#fce4ec', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' }}>
            <img src={LOGO_SRC} alt="Sun-kissed Shelves" style={{ width: 90, height: 90, objectFit: 'contain' }} />
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#f06292', marginBottom: 6, fontFamily: 'sans-serif' }}>We are in love. Come by and say hi.</div>
            <div style={{ fontSize: 20, color: '#880e4f', marginBottom: 8 }}>Find Out More On Sun-kissed Shelves</div>
            <div style={{ fontSize: 12, color: '#c2185b', lineHeight: 1.75, fontFamily: 'sans-serif' }}>
              Track everything you read, watch, and listen to. Share with friends, join a Sun-kissed Society, and never lose track of your next great read again. Your cozy corner of the internet. 🌸
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ background: '#880e4f', padding: '28px 36px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, color: '#fce4ec', marginBottom: 4 }}>Sun-kissed Shelves 🌸</div>
          <div style={{ fontSize: 10, color: '#f48fb1', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16, fontFamily: 'sans-serif' }}>Your Cozy Reading Corner</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 14 }}>
            {['Library', 'Friends', 'Story Diaries', 'Sun-kissed Society'].map(l => (
              <span key={l} style={{ fontSize: 10, color: '#f48fb1', letterSpacing: 1, fontFamily: 'sans-serif' }}>{l}</span>
            ))}
          </div>
          <div style={{ height: 1, background: '#c2185b', margin: '12px 0' }} />
          <div style={{ fontSize: 10, color: '#f48fb1', lineHeight: 1.6, fontFamily: 'sans-serif' }}>Made with 🌸 by Sun-kissed Shelves · Your personal media tracker</div>
        </div>

      </div>
    </div>
  );
}


// ─── FRIENDS ────────────────────────────────────────────────────────────────

function FriendsModal({ currentProfile, friends, friendRequests, onAddFriend, onRemoveFriend, onAcceptRequest, onDeclineRequest, onClose }) {
  const [tab, setTab] = useState('mycode'); // 'mycode' | 'add'
  const [inputCode, setInputCode] = useState('');
  const [status, setStatus] = useState(null); // { type: 'success'|'error', msg }
  const [adding, setAdding] = useState(false);
  const [copied, setCopied] = useState(false);

  const myCode = toFriendCode(currentProfile.id);

  const copyCode = () => {
    navigator.clipboard.writeText(myCode).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); });
  };

  const handleAdd = async () => {
    if (!inputCode.trim()) return;
    setAdding(true);
    setStatus(null);
    const result = await onAddFriend(inputCode.trim());
    if (result.success) setStatus({ type: 'success', msg: `🎉 You're now friends with ${result.name}!` });
    else setStatus({ type: 'error', msg: result.error });
    setAdding(false);
    setInputCode('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div style={{ background: "#fff5f8", padding: "24px 24px 16px" }}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">👯 Friends</h2>
              <p className="text-sm text-gray-600 mt-1">Connect via friend codes to see each other's Nooks!</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition"><X className="w-5 h-5" /></button>
          </div>
          {/* Tabs */}
          <div className="flex gap-2 mt-4">
            {[['mycode','🪪 My Code'],['add','➕ Add Friend'],['requests','📬 Requests']].map(([key, label]) => (
              <button key={key} onClick={() => { setTab(key); setStatus(null); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${tab === key ? 'bg-white shadow text-pink-600' : 'text-gray-600 hover:bg-white hover:bg-opacity-50'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {tab === 'mycode' && (
            <div>
              <p className="text-sm text-gray-600 mb-4">Share this code with friends so they can add you! Anyone with your code can view your Sun-kissed Shelves collection.</p>
              
              {/* Big, prominent code display */}
              <div style={{ background: "#fff9e6", border: "2px dashed #fde68a", borderRadius: 16, padding: 24, textAlign: "center", marginBottom: 16 }}>
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">✨ Your Unique Friend Code</p>
                <div className="bg-white rounded-xl px-4 py-3 shadow-inner mb-3">
                  <p className="text-3xl font-black text-pink-600 tracking-widest font-mono break-all select-all">{myCode}</p>
                </div>
                <p className="text-xs text-gray-500">Tap the code to select it, or use the button below</p>
              </div>
              
              <button onClick={copyCode}
                className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 text-lg ${copied ? 'bg-green-500 text-white shadow-lg' : 'bg-pink-500 text-white hover:bg-pink-600 shadow-md hover:shadow-lg'}`}>
                {copied ? '✅ Copied to clipboard!' : '📋 Copy My Friend Code'}
              </button>
              
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-3">
                <p className="text-xs text-blue-700 font-semibold mb-1">💡 How it works:</p>
                <ol className="text-xs text-blue-600 space-y-1 list-decimal list-inside">
                  <li>Share your code with a friend</li>
                  <li>They go to "Add Friend" and paste your code</li>
                  <li>They can now see your Sun-kissed Shelves!</li>
                  <li>Add their code too to see theirs</li>
                </ol>
              </div>
            </div>
          )}

          {tab === 'add' && (
            <div>
              <p className="text-sm text-gray-600 mb-4">Got a friend's code? Paste it below to add them and browse their collection!</p>
              <div className="space-y-3 mb-3">
                <input
                  value={inputCode}
                  onChange={e => setInputCode(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                  placeholder="Enter 10-digit code…"
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 font-mono text-lg tracking-wider text-center bg-gray-50"
                  autoFocus
                  maxLength={10}
                  inputMode="numeric"
                />
                <button onClick={handleAdd} disabled={adding || !inputCode.trim()}
                  className="w-full py-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 transition disabled:opacity-50 font-semibold text-lg shadow-md">
                  {adding ? '🔍 Looking up...' : '🤝 Add Friend'}
                </button>
              </div>
              {status && (
                <div className={`px-4 py-3 rounded-xl text-sm font-medium ${
                  status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' 
                  : status.type === 'pending' ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {status.msg}
                </div>
              )}
              <p className="text-xs text-gray-400 text-center mt-3">Your friend needs to have opened their Sun-kissed Shelves at least once for this to work!</p>
            </div>
          )}

          {tab === 'requests' && (
            <div>
              {(!friendRequests || friendRequests.length === 0) ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">📬</div>
                  <p className="text-gray-500 text-sm">No pending friend requests!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-500 mb-3">These people want to be your Sun-kissed Shelves friend 🌸</p>
                  {friendRequests.map(req => (
                    <div key={req.id} className="flex items-center justify-between bg-pink-50 rounded-xl p-4 border border-pink-100">
                      <div className="flex items-center gap-3">
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#fce4ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#c2185b" }}>
                          {req.from_name ? req.from_name[0].toUpperCase() : '?'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{req.from_name}</p>
                          <p className="text-xs text-gray-400">Sent {new Date(req.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => onAcceptRequest(req)}
                          className="bg-pink-500 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-pink-600 transition font-semibold">
                          Accept
                        </button>
                        <button onClick={() => onDeclineRequest(req)}
                          className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-lg hover:bg-gray-200 transition">
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Friends list */}
          {friends.length > 0 && (
            <div className="mt-6 border-t pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 font-semibold">Your Friends ({friends.length})</p>
              <div className="space-y-2">
                {friends.map(f => (
                  <div key={f.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#fce4ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#c2185b" }}>
                        {f.name[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{f.name}</p>
                        <p className="text-xs text-gray-400">Added {new Date(f.addedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button onClick={() => { if (confirm(`Remove ${f.name} from friends?`)) onRemoveFriend(f.id); }}
                      className="text-xs text-red-400 hover:text-red-600 transition px-2 py-1 rounded hover:bg-red-50 border border-transparent hover:border-red-200">
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {friends.length === 0 && tab === 'mycode' && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-400">No friends added yet — share your code to get started! 💌</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ─── MESSAGES ────────────────────────────────────────────────────────────────

function MessagesView({ currentProfile, friends, scheme, onBack }) {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = React.useRef(null);

  const SB_URL = 'https://qtulldlkvxwdvhddebmr.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0dWxsZGxrdnh3ZHZoZGRlYm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNDI3MTYsImV4cCI6MjA4ODkxODcxNn0.WY6enghLDXZPGKDEbVd0cJp5_BsQ5zQMDC2XO87tzAE';
  const headers = { 'Content-Type': 'application/json', 'apikey': SB_KEY, 'Authorization': `Bearer ${_authToken || SB_KEY}` };

  const loadMessages = async (friend) => {
    setLoading(true);
    try {
      const convId = [currentProfile.id, friend.id].sort().join('_');
      const res = await fetch(
        `${SB_URL}/rest/v1/messages?conversation_id=eq.${convId}&order=created_at.asc&select=*`,
        { headers }
      );
      if (res.ok) setMessages(await res.json() || []);
    } catch(e) {}
    setLoading(false);
  };

  useEffect(() => {
    if (selectedFriend) loadMessages(selectedFriend);
  }, [selectedFriend]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedFriend || sending) return;
    setSending(true);
    const convId = [currentProfile.id, selectedFriend.id].sort().join('_');
    const msg = {
      conversation_id: convId,
      sender_id: currentProfile.id,
      sender_name: currentProfile.name,
      recipient_id: selectedFriend.id,
      content: newMessage.trim(),
      created_at: new Date().toISOString(),
    };
    try {
      const res = await fetch(`${SB_URL}/rest/v1/messages`, {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=representation' },
        body: JSON.stringify(msg),
      });
      if (res.ok) {
        const saved = await res.json();
        setMessages(prev => [...prev, saved[0] || msg]);
        setNewMessage('');
      }
    } catch(e) {}
    setSending(false);
  };

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Friend list */}
      <div style={{ width: 220, background: scheme.societyBg, borderRight: `1px solid ${scheme.societyBorder}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 16px 12px', borderBottom: `1px solid ${scheme.societyBorder}` }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: scheme.sidebarTextMuted, fontSize: 12, marginBottom: 8, display: 'block' }}>← Back</button>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: scheme.sidebarActiveText, fontWeight: 700 }}>💬 Messages</div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
          {friends.length === 0 ? (
            <div style={{ padding: 16, textAlign: 'center', color: scheme.sidebarTextMuted, fontSize: 12 }}>Add friends to start messaging! 🌸</div>
          ) : friends.map(friend => (
            <button key={friend.id} onClick={() => setSelectedFriend(friend)}
              style={{ width: '100%', textAlign: 'left', padding: '10px 12px', borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 10, background: selectedFriend?.id === friend.id ? scheme.sidebarActive : 'transparent' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                {friend.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: scheme.sidebarActiveText }}>{friend.name}</div>
                <div style={{ fontSize: 10, color: scheme.sidebarTextMuted }}>Tap to message</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: scheme.bg }}>
        {!selectedFriend ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 48 }}>💬</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: scheme.sidebarActiveText }}>Select a friend to message</div>
            <div style={{ fontSize: 13, color: scheme.sidebarTextMuted }}>Send notes, share picks, and chat about your faves! 🌸</div>
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div style={{ padding: '14px 24px', borderBottom: `1px solid ${scheme.societyBorder}`, background: scheme.societyBg, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>
                {selectedFriend.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: scheme.sidebarActiveText }}>{selectedFriend.name}</div>
                <div style={{ fontSize: 11, color: scheme.sidebarTextMuted }}>Sun-kissed Shelves friend 🌸</div>
              </div>
              <button onClick={() => { loadMessages(selectedFriend); }} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: scheme.sidebarTextMuted, fontSize: 12 }}>↻ Refresh</button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {loading ? (
                <div style={{ textAlign: 'center', color: scheme.sidebarTextMuted, marginTop: 40 }}>Loading messages...</div>
              ) : messages.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: 60 }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>🌸</div>
                  <div style={{ color: scheme.sidebarTextMuted, fontSize: 14 }}>No messages yet! Say hi to {selectedFriend.name}!</div>
                </div>
              ) : messages.map((msg, i) => {
                const isMe = msg.sender_id === currentProfile.id;
                const showDate = i === 0 || formatDate(messages[i-1].created_at) !== formatDate(msg.created_at);
                return (
                  <div key={msg.id || i}>
                    {showDate && (
                      <div style={{ textAlign: 'center', fontSize: 11, color: scheme.sidebarTextMuted, margin: '8px 0', fontFamily: 'sans-serif' }}>{formatDate(msg.created_at)}</div>
                    )}
                    <div style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                      <div style={{ maxWidth: '70%' }}>
                        <div style={{ background: isMe ? scheme.badge : scheme.societyBg, color: isMe ? scheme.badgeText : scheme.sidebarActiveText, borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px', padding: '10px 14px', fontSize: 13, lineHeight: 1.5, border: isMe ? 'none' : `1px solid ${scheme.societyBorder}` }}>
                          {msg.content}
                        </div>
                        <div style={{ fontSize: 10, color: scheme.sidebarTextMuted, marginTop: 3, textAlign: isMe ? 'right' : 'left', fontFamily: 'sans-serif' }}>{formatTime(msg.created_at)}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '14px 24px', borderTop: `1px solid ${scheme.societyBorder}`, background: scheme.societyBg, display: 'flex', gap: 10, alignItems: 'flex-end' }}>
              <textarea
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder={`Message ${selectedFriend.name}...`}
                rows={1}
                style={{ flex: 1, padding: '10px 14px', borderRadius: 20, border: `1px solid ${scheme.societyBorder}`, background: '#fff', fontSize: 13, resize: 'none', outline: 'none', fontFamily: 'sans-serif', color: scheme.sidebarActiveText, lineHeight: 1.5 }}
              />
              <button onClick={sendMessage} disabled={!newMessage.trim() || sending}
                style={{ background: scheme.badge, color: scheme.badgeText, border: 'none', borderRadius: '50%', width: 42, height: 42, cursor: 'pointer', fontSize: 16, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: !newMessage.trim() ? 0.5 : 1 }}>
                ➤
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


// ─── SUNKISSED SOCIETY ────────────────────────────────────────────────────────

function SunkissedSocietyView({ currentProfile, friends, scheme, onBack }) {
  const [societies, setSocieties] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBook, setNewBook] = useState('');
  const [newType, setNewType] = useState('books');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSociety, setSelectedSociety] = useState(null);

  const SUPABASE_URL_S = 'https://qtulldlkvxwdvhddebmr.supabase.co';
  const SUPABASE_KEY_S = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0dWxsZGxrdnh3ZHZoZGRlYm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNDI3MTYsImV4cCI6MjA4ODkxODcxNn0.WY6enghLDXZPGKDEbVd0cJp5_BsQ5zQMDC2XO87tzAE';
  const headers = { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY_S, 'Authorization': `Bearer ${_authToken || SUPABASE_KEY_S}` };

  useEffect(() => { loadSocieties(); }, []);

  const loadSocieties = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${SUPABASE_URL_S}/rest/v1/societies?or=(creator_id.eq.${currentProfile.id},members.cs.["${currentProfile.id}"])&select=*&order=created_at.desc`,
        { headers }
      );
      if (res.ok) {
        const data = await res.json();
        setSocieties(data || []);
      }
    } catch(e) {}
    setLoading(false);
  };

  const createSociety = async () => {
    if (!newName.trim() || !newBook.trim()) return;
    const members = [currentProfile.id, ...selectedMembers];
    const memberNames = { [currentProfile.id]: currentProfile.name };
    friends.forEach(f => { if (selectedMembers.includes(f.id)) memberNames[f.id] = f.name; });
    try {
      const res = await fetch(`${SUPABASE_URL_S}/rest/v1/societies`, {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=representation' },
        body: JSON.stringify({
          name: newName.trim(),
          current_title: newBook.trim(),
          type: newType,
          creator_id: currentProfile.id,
          creator_name: currentProfile.name,
          members,
          member_names: memberNames,
          progress: 0,
          created_at: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        setNewName(''); setNewBook(''); setSelectedMembers([]); setShowCreate(false);
        await loadSocieties();
      }
    } catch(e) {}
  };

  const updateProgress = async (id, progress) => {
    try {
      await fetch(`${SUPABASE_URL_S}/rest/v1/societies?id=eq.${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ progress }),
      });
      setSocieties(prev => prev.map(s => s.id === id ? { ...s, progress } : s));
    } catch(e) {}
  };

  const typeEmoji = { books: '📚', tv: '📺', movies: '🎬', music: '🎵' };

  return (
    <div style={{ padding: 32, maxWidth: 900, margin: '0 auto' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: scheme.sidebarTextMuted, fontSize: 13, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 4 }}>
        ← Back to library
      </button>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 28, color: scheme.sidebarActiveText, fontWeight: 700, marginBottom: 4 }}>{scheme.societyEmoji} {scheme.societyName}</h1>
          <p style={{ fontSize: 14, color: scheme.sidebarTextMuted }}>Your cozy clubs for books and shows — invite friends and read together!</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)}
          style={{ background: scheme.accent, color: scheme.accentText, border: 'none', borderRadius: 10, padding: '10px 18px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          + New Society
        </button>
      </div>

      {showCreate && (
        <div style={{ background: scheme.societyBg, border: `1px solid ${scheme.societyBorder}`, borderRadius: 14, padding: 24, marginBottom: 28 }}>
          <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: scheme.sidebarActiveText, marginBottom: 16 }}>Start a new Society</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ fontSize: 11, color: scheme.sidebarTextMuted, display: 'block', marginBottom: 4 }}>Society Name</label>
              <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Romcom Lovers"
                style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${scheme.societyBorder}`, background: scheme.societyCardBg, fontSize: 13, color: scheme.sidebarActiveText }} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: scheme.sidebarTextMuted, display: 'block', marginBottom: 4 }}>Currently Reading/Watching</label>
              <input value={newBook} onChange={e => setNewBook(e.target.value)} placeholder="e.g. Beach Read"
                style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${scheme.societyBorder}`, background: scheme.societyCardBg, fontSize: 13, color: scheme.sidebarActiveText }} />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, color: scheme.sidebarTextMuted, display: 'block', marginBottom: 6 }}>Type</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['books','tv','movies','music'].map(t => (
                <button key={t} onClick={() => setNewType(t)}
                  style={{ padding: '6px 14px', borderRadius: 20, border: newType === t ? `2px solid ${scheme.accent}` : `1px solid ${scheme.societyBorder}`, background: newType === t ? scheme.sidebarActive : scheme.societyCardBg, cursor: 'pointer', fontSize: 12, color: scheme.sidebarActiveText, fontWeight: newType === t ? 600 : 400 }}>
                  {typeEmoji[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          {friends.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: scheme.sidebarTextMuted, display: 'block', marginBottom: 6 }}>Invite Friends</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {friends.map(f => (
                  <button key={f.id} onClick={() => setSelectedMembers(prev => prev.includes(f.id) ? prev.filter(id => id !== f.id) : [...prev, f.id])}
                    style={{ padding: '6px 14px', borderRadius: 20, border: selectedMembers.includes(f.id) ? `2px solid ${scheme.accent}` : `1px solid ${scheme.societyBorder}`, background: selectedMembers.includes(f.id) ? scheme.sidebarActive : scheme.societyCardBg, cursor: 'pointer', fontSize: 12, color: scheme.sidebarActiveText, fontWeight: selectedMembers.includes(f.id) ? 600 : 400 }}>
                    {f.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={createSociety}
              style={{ background: scheme.accent, color: scheme.accentText, border: 'none', borderRadius: 8, padding: '9px 20px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
              {scheme.societyEmoji} Create {scheme.societyName.split(' ')[0]} Society
            </button>
            <button onClick={() => setShowCreate(false)}
              style={{ background: 'none', border: `1px solid ${scheme.societyBorder}`, borderRadius: 8, padding: '9px 16px', cursor: 'pointer', fontSize: 13, color: scheme.sidebarTextMuted }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: scheme.sidebarTextMuted }}>Loading your societies...</div>
      ) : societies.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, background: scheme.societyBg, borderRadius: 14, border: `1.5px dashed ${scheme.societyBorder}` }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>☀️</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: scheme.sidebarActiveText, marginBottom: 8 }}>No societies yet!</div>
          <div style={{ fontSize: 14, color: scheme.sidebarTextMuted }}>Start one and invite your friends to read or watch together 🌸</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {societies.map(society => {
            const memberNames = society.member_names || {};
            const memberList = Object.values(memberNames);
            return (
              <div key={society.id} onClick={() => setSelectedSociety(society)} style={{ background: scheme.societyCardBg, border: `1px solid ${scheme.societyBorder}`, borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', gap: 10, cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: scheme.sidebarActiveText, marginBottom: 2 }}>{society.name}</div>
                    <div style={{ fontSize: 11, color: scheme.sidebarTextMuted }}>{typeEmoji[society.type] || '📚'} {society.current_title}</div>
                  </div>
                  <div style={{ background: scheme.sidebarActive, borderRadius: 20, padding: '3px 10px', fontSize: 10, color: scheme.sidebarActiveText, fontWeight: 500 }}>{society.type}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {memberList.slice(0, 5).map((name, i) => (
                    <div key={i} style={{ width: 24, height: 24, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, marginLeft: i > 0 ? -6 : 0, border: `2px solid ${scheme.societyCardBg}` }}>
                      {name[0].toUpperCase()}
                    </div>
                  ))}
                  <span style={{ fontSize: 11, color: scheme.sidebarTextMuted, marginLeft: 6 }}>{memberList.length} {memberList.length === 1 ? 'member' : 'members'}</span>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: scheme.sidebarTextMuted }}>Progress</span>
                    <span style={{ fontSize: 11, color: scheme.sidebarTextMuted, fontWeight: 600 }}>{society.progress || 0}%</span>
                  </div>
                  <div style={{ height: 6, background: scheme.progressBg, borderRadius: 3, overflow: 'hidden', marginBottom: 6 }}>
                    <div style={{ height: '100%', width: `${society.progress || 0}%`, background: scheme.accent, borderRadius: 3 }}></div>
                  </div>
                  {society.creator_id === currentProfile.id && (
                    <input type="range" min="0" max="100" step="5" value={society.progress || 0}
                      onChange={e => updateProgress(society.id, parseInt(e.target.value))}
                      style={{ width: '100%', accentColor: scheme.accent }} />
                  )}
                </div>
                <div style={{ fontSize: 11, color: scheme.sidebarTextMuted }}>Started by {society.creator_name}</div>
              </div>
            );
          })}
        </div>
      )}
      {/* Society Detail Modal */}
      {selectedSociety && (
        <SocietyDetailView
          society={selectedSociety}
          currentProfile={currentProfile}
          scheme={scheme}
          onClose={() => setSelectedSociety(null)}
          onProgressUpdate={(id, progress) => {
            updateProgress(id, progress);
            setSelectedSociety(prev => ({ ...prev, progress }));
          }}
        />
      )}
    </div>
  );
}

function SocietyDetailView({ society, currentProfile, scheme, onClose, onProgressUpdate }) {
  const [tab, setTab] = useState('notes'); // 'notes' | 'diaries'
  const [notes, setNotes] = useState([]);
  const [diaryEntries, setDiaryEntries] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [newDiary, setNewDiary] = useState('');
  const [loading, setLoading] = useState(true);

  const SB_URL = 'https://qtulldlkvxwdvhddebmr.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0dWxsZGxrdnh3ZHZoZGRlYm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNDI3MTYsImV4cCI6MjA4ODkxODcxNn0.WY6enghLDXZPGKDEbVd0cJp5_BsQ5zQMDC2XO87tzAE';
  const headers = { 'Content-Type': 'application/json', 'apikey': SB_KEY, 'Authorization': `Bearer ${_authToken || SB_KEY}` };

  useEffect(() => { loadContent(); }, []);

  const loadContent = async () => {
    setLoading(true);
    try {
      const [notesRes, diaryRes] = await Promise.all([
        fetch(`${SB_URL}/rest/v1/society_notes?society_id=eq.${society.id}&order=created_at.desc&select=*`, { headers }),
        fetch(`${SB_URL}/rest/v1/society_diaries?society_id=eq.${society.id}&order=created_at.desc&select=*`, { headers }),
      ]);
      if (notesRes.ok) setNotes(await notesRes.json() || []);
      if (diaryRes.ok) setDiaryEntries(await diaryRes.json() || []);
    } catch(e) {}
    setLoading(false);
  };

  const postNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await fetch(`${SB_URL}/rest/v1/society_notes`, {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=representation' },
        body: JSON.stringify({ society_id: society.id, author_id: currentProfile.id, author_name: currentProfile.name, content: newNote.trim(), created_at: new Date().toISOString() }),
      });
      if (res.ok) { const data = await res.json(); setNotes(prev => [data[0], ...prev]); setNewNote(''); }
    } catch(e) {}
  };

  const postDiary = async () => {
    if (!newDiary.trim()) return;
    try {
      const res = await fetch(`${SB_URL}/rest/v1/society_diaries`, {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=representation' },
        body: JSON.stringify({ society_id: society.id, author_id: currentProfile.id, author_name: currentProfile.name, content: newDiary.trim(), created_at: new Date().toISOString() }),
      });
      if (res.ok) { const data = await res.json(); setDiaryEntries(prev => [data[0], ...prev]); setNewDiary(''); }
    } catch(e) {}
  };

  const memberNames = Object.values(society.member_names || {});
  const typeEmoji = { books: '📚', tv: '📺', movies: '🎬', music: '🎵' };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}>
      <div style={{ background: scheme.bg, borderRadius: 16, width: '100%', maxWidth: 680, maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: `1px solid ${scheme.societyBorder}` }}>
        
        {/* Header */}
        <div style={{ padding: '20px 24px 16px', background: scheme.societyBg, borderBottom: `1px solid ${scheme.societyBorder}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: scheme.sidebarActiveText, fontWeight: 700, marginBottom: 4 }}>{society.name}</div>
            <div style={{ fontSize: 12, color: scheme.sidebarTextMuted }}>{typeEmoji[society.type]} {society.current_title} · {memberNames.length} members</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
              {memberNames.slice(0,6).map((name, i) => (
                <div key={i} style={{ width: 26, height: 26, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>{name[0].toUpperCase()}</div>
              ))}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: scheme.sidebarTextMuted, lineHeight: 1 }}>✕</button>
        </div>

        {/* Progress */}
        <div style={{ padding: '12px 24px', background: scheme.societyBg, borderBottom: `1px solid ${scheme.societyBorder}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: scheme.sidebarTextMuted }}>Progress</span>
            <span style={{ fontSize: 11, color: scheme.sidebarTextMuted, fontWeight: 600 }}>{society.progress || 0}%</span>
          </div>
          <div style={{ height: 6, background: scheme.progressBg, borderRadius: 3, overflow: 'hidden', marginBottom: society.creator_id === currentProfile.id ? 6 : 0 }}>
            <div style={{ height: '100%', width: `${society.progress || 0}%`, background: scheme.accent, borderRadius: 3 }}></div>
          </div>
          {society.creator_id === currentProfile.id && (
            <input type="range" min="0" max="100" step="5" value={society.progress || 0}
              onChange={e => onProgressUpdate(society.id, parseInt(e.target.value))}
              style={{ width: '100%', accentColor: scheme.accent }} />
          )}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: `1px solid ${scheme.societyBorder}`, background: scheme.societyBg }}>
          {[['notes', '📝 Shared Notes'], ['diaries', '📖 Story Diaries']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{ flex: 1, padding: '12px', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: tab === key ? 600 : 400, background: tab === key ? scheme.bg : 'transparent', color: tab === key ? scheme.sidebarActiveText : scheme.sidebarTextMuted, borderBottom: tab === key ? `2px solid ${scheme.accent}` : '2px solid transparent' }}>
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          {loading ? (
            <div style={{ textAlign: 'center', color: scheme.sidebarTextMuted, padding: 40 }}>Loading...</div>
          ) : tab === 'notes' ? (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <input value={newNote} onChange={e => setNewNote(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && postNote()}
                  placeholder="Share a note with the group..."
                  style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: `1px solid ${scheme.societyBorder}`, background: scheme.societyCardBg, fontSize: 13, outline: 'none', color: scheme.sidebarActiveText }} />
                <button onClick={postNote} style={{ background: scheme.accent, color: scheme.accentText, border: 'none', borderRadius: 10, padding: '10px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Post</button>
              </div>
              {notes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: scheme.sidebarTextMuted }}>No notes yet! Share your thoughts 📝</div>
              ) : notes.map((note, i) => (
                <div key={note.id || i} style={{ background: scheme.societyCardBg, border: `1px solid ${scheme.societyBorder}`, borderRadius: 10, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{note.author_name?.[0]?.toUpperCase()}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: scheme.sidebarActiveText }}>{note.author_name}</div>
                      <div style={{ fontSize: 10, color: scheme.sidebarTextMuted }}>{new Date(note.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: scheme.sidebarActiveText, lineHeight: 1.6 }}>{note.content}</div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: 16 }}>
                <textarea value={newDiary} onChange={e => setNewDiary(e.target.value)}
                  placeholder="Share a diary entry about this book/show..."
                  rows={3}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1px solid ${scheme.societyBorder}`, background: scheme.societyCardBg, fontSize: 13, resize: 'vertical', outline: 'none', color: scheme.sidebarActiveText, fontFamily: 'Georgia, serif', boxSizing: 'border-box' }} />
                <button onClick={postDiary} style={{ marginTop: 8, background: scheme.accent, color: scheme.accentText, border: 'none', borderRadius: 10, padding: '9px 18px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Post Entry</button>
              </div>
              {diaryEntries.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: scheme.sidebarTextMuted }}>No diary entries yet! Share your thoughts on what you're reading/watching 📖</div>
              ) : diaryEntries.map((entry, i) => (
                <div key={entry.id || i} style={{ background: scheme.societyCardBg, border: `1px solid ${scheme.societyBorder}`, borderRadius: 10, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: scheme.badge, color: scheme.badgeText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{entry.author_name?.[0]?.toUpperCase()}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: scheme.sidebarActiveText }}>{entry.author_name}</div>
                      <div style={{ fontSize: 10, color: scheme.sidebarTextMuted }}>{new Date(entry.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: scheme.sidebarActiveText, lineHeight: 1.75, fontFamily: 'Georgia, serif' }}>{entry.content}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FriendNookView({ friend, onBack, onRemove }) {
  const colors = (getScheme(friend.colorScheme || 'sunkissed').colors);
  const items = friend.items || [];
  const [filterType, setFilterType] = useState('all');

  const counts = {
    all: items.length,
    books: items.filter(i => i.type === 'books').length,
    movies: items.filter(i => i.type === 'movies').length,
    tv: items.filter(i => i.type === 'tv').length,
    music: items.filter(i => i.type === 'music').length,
  };

  const filtered = filterType === 'all' ? items : items.filter(i => i.type === filterType);
  const topRated = [...items].filter(i => i.rating > 0).sort((a,b) => b.rating - a.rating).slice(0, 4);
  const lastUpdated = friend.publishedAt ? new Date(friend.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : null;

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-3 transition">
            <ChevronLeft className="w-4 h-4" /> Back to my nook
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[2]})` }}>
              {friend.name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{friend.name}'s Nook 🌸</h1>
              {lastUpdated && <p className="text-sm text-gray-400">Last seen: {lastUpdated}</p>}
            </div>
          </div>
        </div>
        <button onClick={onRemove} className="text-xs text-red-400 hover:text-red-600 transition px-3 py-2 rounded-lg hover:bg-red-50 border border-red-200 mt-8">
          Remove Friend
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📚</p>
          <p className="text-gray-500 text-lg">{friend.name}'s nook is empty so far!</p>
        </div>
      ) : (
        <>
          {/* Stats strip */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            {[['📚', 'Books', counts.books], ['🎬', 'Movies', counts.movies], ['📺', 'TV Shows', counts.tv], ['🎵', 'Music', counts.music]].map(([emoji, label, count]) => (
              <div key={label} className="rounded-2xl p-4 text-center shadow-sm" style={{ backgroundColor: colors[['Books','Movies','TV Shows','Music'].indexOf(label) % colors.length] }}>
                <div className="text-2xl mb-1">{emoji}</div>
                <div className="text-2xl font-black text-gray-800">{count}</div>
                <div className="text-xs text-gray-600">{label}</div>
              </div>
            ))}
          </div>

          {/* Top Rated */}
          {topRated.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3">⭐ {friend.name}'s Top Picks</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {topRated.map((item, i) => (
                  <div key={item.id} className="rounded-xl p-4 shadow-sm" style={{ backgroundColor: colors[i % colors.length] }}>
                    <div className="text-2xl mb-2">{EMOJIS[item.type]}</div>
                    <p className="font-bold text-sm text-gray-800 line-clamp-2">{item.title}</p>
                    {item.author && <p className="text-xs text-gray-600 mt-1">{item.author}</p>}
                    <div className="flex mt-2">
                      {Array.from({ length: item.rating }).map((_,s) => <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Collection */}
          <div>
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <h2 className="text-xl font-bold text-gray-800 mr-2">Full Collection</h2>
              {[['all','All'], ['books','📚'], ['movies','🎬'], ['tv','📺'], ['music','🎵']].map(([key, label]) => (
                <button key={key} onClick={() => setFilterType(key)}
                  className={`px-3 py-1 rounded-full text-sm transition ${filterType === key ? 'text-white shadow-sm' : 'bg-white bg-opacity-70 text-gray-600 hover:bg-white'}`}
                  style={filterType === key ? { backgroundColor: colors[0] } : {}}>
                  {label} {key !== 'all' ? `(${counts[key]})` : `(${counts.all})`}
                </button>
              ))}
            </div>
            <div className="space-y-6">
              {Array.from({ length: Math.ceil(filtered.length / 7) }, (_, si) => (
                <div key={si} className="relative">
                  <div className="flex items-end gap-1 pb-2 min-h-[220px]">
                    {filtered.slice(si * 7, (si + 1) * 7).map((item, i) => {
                      const hash = item.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
                      const bgColor = colors[hash % colors.length];
                      const heights = ['200px','180px','220px','170px','210px'];
                      const height = heights[hash % heights.length];
                      return (
                        <div key={item.id} style={{ width: '72px', height, backgroundColor: bgColor, flexShrink: 0 }}
                          className="rounded-sm shadow-lg flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 flex items-center justify-center px-2">
                            <div style={{ writingMode: 'vertical-rl' }}>
                              <p className="text-white font-black text-sm whitespace-nowrap overflow-hidden text-ellipsis">{item.title}</p>
                              {item.author && <p className="text-white text-xs font-bold opacity-80 mt-1">{item.author}</p>}
                            </div>
                          </div>
                          {item.starred && <div className="absolute top-1 right-1"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /></div>}
                        </div>
                      );
                    })}
                  </div>
                  <div className="h-3 bg-gradient-to-b from-amber-700 to-amber-900 rounded-sm shadow-md"></div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

// ─── STORY DIARIES ──────────────────────────────────────────────────────────

const DIARY_MOODS = [
  { emoji: "🥹", label: "Emotional" },
  { emoji: "😱", label: "Shocked" },
  { emoji: "🫶", label: "Loved it" },
  { emoji: "😴", label: "Bored" },
  { emoji: "🔥", label: "Obsessed" },
  { emoji: "💔", label: "Heartbroken" },
  { emoji: "😂", label: "Hilarious" },
  { emoji: "🤯", label: "Mind blown" },
];

const DIARY_CATEGORIES = ["Series", "Movie", "Anime", "Documentary", "Show", "Film"];

const DIARY_CARD_COLORS = ["#f0e6d3", "#dce8f0", "#e8f0dc", "#f0dce8", "#dce0f0", "#f0e8dc"];

function DiaryStarRating({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {[1,2,3,4,5].map(s => (
        <button key={s} onClick={() => onChange && onChange(s)}
          style={{ background: "none", border: "none", cursor: onChange ? "pointer" : "default", fontSize: "18px", color: s <= value ? "#c4956a" : "#d4c4b0", transition: "transform 0.15s", padding: "0 1px", lineHeight: 1 }}
          onMouseEnter={e => onChange && (e.target.style.transform = "scale(1.3)")}
          onMouseLeave={e => onChange && (e.target.style.transform = "scale(1)")}>★</button>
      ))}
    </div>
  );
}

function DiaryTagInput({ tags, setTags }) {
  const [input, setInput] = useState("");
  const handleKey = (e) => {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      if (!tags.includes(input.trim())) setTags([...tags, input.trim()]);
      setInput("");
    }
    if (e.key === "Backspace" && !input && tags.length) setTags(tags.slice(0, -1));
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", background: "rgba(255,255,255,0.6)", border: "1.5px solid #e0d4c8", borderRadius: "10px", padding: "7px 12px", minHeight: "40px" }}>
      {tags.map(t => (
        <span key={t} style={{ background: "#e8d5b7", color: "#7a5c3a", borderRadius: "20px", padding: "2px 9px", fontSize: "12px", display: "flex", alignItems: "center", gap: "4px" }}>
          #{t}
          <button onClick={() => setTags(tags.filter(x => x !== t))} style={{ background: "none", border: "none", cursor: "pointer", color: "#a07850", fontSize: "13px", lineHeight: 1, padding: 0 }}>×</button>
        </span>
      ))}
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
        placeholder={tags.length === 0 ? "add tags, press Enter…" : ""}
        style={{ border: "none", background: "transparent", outline: "none", fontSize: "13px", color: "#7a5c3a", minWidth: "80px", flex: 1, fontFamily: "inherit" }} />
    </div>
  );
}

function MoodSuggester({ items, onClose }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getSuggestions = async (mood) => {
    setSelectedMood(mood);
    setIsLoading(true);
    setSuggestions([]);
    try {
      const collection = items.slice(0, 20).map(i => ({ title: i.title, type: i.type, rating: i.rating }));
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `The user is feeling "${mood.label}" (${mood.emoji}) and wants to watch something. Based on their Sun-kissed Shelves collection context, suggest 4 things to watch that match this mood. Return ONLY a JSON array, no markdown.

User's collection context: ${JSON.stringify(collection)}

Return format (ONLY JSON):
[
  {
    "title": "Title",
    "type": "Movie/Series/Anime/Film",
    "reason": "Why it fits this mood (12 words max)",
    "platform": "Netflix/HBO/Disney+/etc"
  }
]`
          }]
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("\n");
      const clean = text.replace(/```json|```/g, "").trim();
      setSuggestions(JSON.parse(clean));
    } catch (e) {
      setSuggestions([{ title: "Couldn't load suggestions", type: "", reason: "Please try again", platform: "" }]);
    }
    setIsLoading(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "20px" }}>
      <div style={{ background: "#faf6f0", borderRadius: "24px", maxWidth: "520px", width: "100%", maxHeight: "85vh", overflow: "auto", padding: "32px", fontFamily: "Georgia, serif", boxShadow: "0 24px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: "700", color: "#2c1f14" }}>What's your vibe? ✨</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#9a8070" }}>×</button>
        </div>
        <p style={{ color: "#9a8070", fontSize: "13px", marginBottom: "20px", fontStyle: "italic" }}>Pick a mood and get personalized watch suggestions</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
          {DIARY_MOODS.map(m => (
            <button key={m.emoji} onClick={() => getSuggestions(m)}
              style={{ background: selectedMood?.emoji === m.emoji ? "#2c1f14" : "rgba(255,255,255,0.8)", color: selectedMood?.emoji === m.emoji ? "#e8d5b7" : "#5a4535", border: "1.5px solid #e0d4c8", borderRadius: "20px", padding: "7px 14px", fontSize: "13px", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "5px" }}>
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
        {isLoading && <div style={{ textAlign: "center", color: "#9a8070", padding: "20px", fontStyle: "italic" }}>✨ Finding the perfect match…</div>}
        {suggestions.length > 0 && !isLoading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{ fontSize: "12px", color: "#9a8070", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>Suggestions for {selectedMood?.emoji} {selectedMood?.label}</p>
            {suggestions.map((s, i) => (
              <div key={i} style={{ background: DIARY_CARD_COLORS[i % DIARY_CARD_COLORS.length], borderRadius: "14px", padding: "14px 16px", border: "1.5px solid rgba(0,0,0,0.05)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "15px", color: "#2c1f14" }}>{s.title}</div>
                    <div style={{ fontSize: "11px", color: "#9a7a5a", textTransform: "uppercase", letterSpacing: "1px", marginTop: "2px" }}>{s.type}</div>
                  </div>
                  {s.platform && <span style={{ fontSize: "11px", background: "rgba(0,0,0,0.07)", color: "#5a4535", borderRadius: "20px", padding: "3px 9px" }}>{s.platform}</span>}
                </div>
                <p style={{ fontSize: "13px", color: "#5a4535", marginTop: "6px", fontStyle: "italic" }}>{s.reason}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StoryDiaries({ profileId, colorScheme, items: nookItems }) {
  const [entries, setEntries] = useState([]);
  const [diaryView, setDiaryView] = useState("home");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filterMood, setFilterMood] = useState(null);
  const [showMoodSuggester, setShowMoodSuggester] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({ title: "", season: "", category: "Series", mood: "", moodLabel: "", rating: 0, review: "", tags: [] });

  useEffect(() => {
    const load = async () => {
      try {
        const result = await window.storage.get(`story-diaries-${profileId}`);
        if (result) setEntries(JSON.parse(result.value));
      } catch(e) {}
      setTimeout(() => setMounted(true), 50);
    };
    load();
  }, [profileId]);

  const saveEntries = async (newEntries) => {
    setEntries(newEntries);
    await safeSave(`story-diaries-${profileId}`, JSON.stringify(newEntries));
  };

  const saveEntry = async () => {
    if (!form.title || !form.review) return;
    const newEntry = { ...form, id: Date.now(), date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), color: DIARY_CARD_COLORS[entries.length % DIARY_CARD_COLORS.length] };
    await saveEntries([newEntry, ...entries]);
    setForm({ title: "", season: "", category: "Series", mood: "", moodLabel: "", rating: 0, review: "", tags: [] });
    setDiaryView("home");
  };

  const filtered = entries.filter(e => {
    const ms = e.title.toLowerCase().includes(search.toLowerCase()) || e.review.toLowerCase().includes(search.toLowerCase());
    const mm = !filterMood || e.mood === filterMood;
    return ms && mm;
  });

  const inp = { background: "rgba(255,255,255,0.7)", border: "1.5px solid #e0d4c8", borderRadius: "10px", padding: "10px 14px", fontSize: "14px", color: "#3d2b1a", width: "100%", outline: "none", boxSizing: "border-box", fontFamily: "Georgia, serif" };
  const lbl = { fontSize: "11px", color: "#8a7060", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "6px", display: "block" };
  const accentColor = (getScheme(colorScheme || 'sunkissed').colors)[0];

  return (
    <div style={{ padding: "40px 48px", minHeight: "100vh", opacity: mounted ? 1 : 0, transition: "opacity 0.4s", fontFamily: "Georgia, serif", color: "#3d2b1a" }}>
      <style>{`
        .diary-card:hover { transform: translateY(-3px) scale(1.01); box-shadow: 0 14px 36px rgba(60,30,10,0.11) !important; }
        .diary-input:focus { border-color: #c4956a !important; background: rgba(255,255,255,0.9) !important; }
        @keyframes diarySlide { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .diary-slide { animation: diarySlide 0.35s ease forwards; }
      `}</style>

      {/* HOME */}
      {diaryView === "home" && !selected && (
        <div className="diary-slide">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
            <div>
              <h1 style={{ fontSize: "30px", fontWeight: "700", color: "#2c1f14", lineHeight: 1.1 }}>📖 Story Diaries</h1>
              <p style={{ color: "#9a8070", fontSize: "14px", marginTop: "4px", fontStyle: "italic" }}>Your personal watch journal ✦</p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setShowMoodSuggester(true)}
                style={{ background: "rgba(255,255,255,0.85)", border: "1.5px solid #e0d4c8", color: "#5a4535", borderRadius: "12px", padding: "10px 18px", fontSize: "13px", cursor: "pointer", fontWeight: "600", transition: "all 0.2s" }}>
                ✨ Mood Picks
              </button>
              <button onClick={() => setDiaryView("new")}
                style={{ background: `linear-gradient(135deg, ${accentColor}, #a07040)`, color: "#fff", border: "none", borderRadius: "12px", padding: "10px 20px", fontSize: "13px", cursor: "pointer", fontWeight: "600", boxShadow: "0 4px 14px rgba(160,112,64,0.3)", transition: "all 0.2s" }}>
                + New Entry
              </button>
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <input className="diary-input" style={inp} placeholder="🔍  Search your diary…" value={search} onChange={e => setSearch(e.target.value)} />
            <div style={{ display: "flex", gap: "7px", marginTop: "10px", flexWrap: "wrap" }}>
              <button onClick={() => setFilterMood(null)} style={{ background: !filterMood ? "#2c1f14" : "rgba(255,255,255,0.7)", color: !filterMood ? "#e8d5b7" : "#7a6555", border: "1.5px solid #e0d4c8", borderRadius: "20px", padding: "4px 12px", fontSize: "12px", cursor: "pointer", transition: "all 0.2s" }}>All</button>
              {DIARY_MOODS.map(m => (
                <button key={m.emoji} onClick={() => setFilterMood(filterMood === m.emoji ? null : m.emoji)}
                  style={{ background: filterMood === m.emoji ? "#2c1f14" : "rgba(255,255,255,0.7)", color: filterMood === m.emoji ? "#e8d5b7" : "#7a6555", border: "1.5px solid #e0d4c8", borderRadius: "20px", padding: "4px 11px", fontSize: "12px", cursor: "pointer", transition: "all 0.2s" }}>
                  {m.emoji} {m.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#b0a090" }}>
              <div style={{ fontSize: "44px", marginBottom: "14px" }}>📝</div>
              <div style={{ fontSize: "18px", marginBottom: "6px" }}>No entries yet…</div>
              <div style={{ fontSize: "13px", fontStyle: "italic" }}>Write about something you just watched!</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
              {filtered.map((entry, i) => (
                <div key={entry.id} className="diary-card" onClick={() => { setSelected(entry); setDiaryView("detail"); }}
                  style={{ background: entry.color || DIARY_CARD_COLORS[i % DIARY_CARD_COLORS.length], borderRadius: "18px", padding: "22px", cursor: "pointer", transition: "all 0.25s", border: "1.5px solid rgba(0,0,0,0.05)", boxShadow: "0 3px 14px rgba(60,30,10,0.06)", animationDelay: `${i * 0.05}s` }}
                  className="diary-card diary-slide">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                    <div>
                      <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#9a7a5a", marginBottom: "3px" }}>{entry.category}</div>
                      <div style={{ fontSize: "17px", fontWeight: "700", color: "#2c1f14", lineHeight: 1.2 }}>{entry.title}</div>
                      {entry.season && <div style={{ fontSize: "12px", color: "#8a7060", fontStyle: "italic" }}>{entry.season}</div>}
                    </div>
                    <div style={{ fontSize: "24px" }}>{entry.mood}</div>
                  </div>
                  <DiaryStarRating value={entry.rating} />
                  <p style={{ fontSize: "13px", color: "#5a4535", lineHeight: "1.6", marginTop: "10px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{entry.review}</p>
                  {entry.tags?.length > 0 && (
                    <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginTop: "10px" }}>
                      {entry.tags.map(t => <span key={t} style={{ fontSize: "11px", background: "rgba(0,0,0,0.07)", color: "#5a4535", borderRadius: "20px", padding: "2px 8px" }}>#{t}</span>)}
                    </div>
                  )}
                  <div style={{ marginTop: "12px", fontSize: "11px", color: "#9a8070" }}>{entry.date}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DETAIL */}
      {diaryView === "detail" && selected && (
        <div className="diary-slide" style={{ maxWidth: "620px" }}>
          <button onClick={() => { setDiaryView("home"); setSelected(null); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#9a8070", fontSize: "14px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "5px", padding: 0, fontFamily: "Georgia, serif" }}>← Back to diary</button>
          <div style={{ background: selected.color || "#f0e6d3", borderRadius: "22px", padding: "36px", border: "1.5px solid rgba(0,0,0,0.05)", boxShadow: "0 6px 32px rgba(60,30,10,0.08)", position: "relative" }}>
            <div style={{ position: "absolute", top: "24px", right: "24px", fontSize: "42px" }}>{selected.mood}</div>
            <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#9a7a5a", marginBottom: "6px" }}>{selected.category}</div>
            <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#2c1f14", lineHeight: 1.1, marginBottom: "4px" }}>{selected.title}</h1>
            {selected.season && <div style={{ fontSize: "14px", color: "#8a7060", fontStyle: "italic", marginBottom: "12px" }}>{selected.season}</div>}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "22px" }}>
              <DiaryStarRating value={selected.rating} />
              <span style={{ fontSize: "12px", color: "#8a7060" }}>{selected.moodLabel}</span>
              <span style={{ fontSize: "12px", color: "#9a8070", marginLeft: "auto" }}>{selected.date}</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: "20px", marginBottom: "20px" }}>
              <p style={{ fontSize: "15px", lineHeight: "1.8", color: "#3d2b1a", fontStyle: "italic" }}>{selected.review}</p>
            </div>
            {selected.tags?.length > 0 && (
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                {selected.tags.map(t => <span key={t} style={{ fontSize: "12px", background: "rgba(0,0,0,0.08)", color: "#5a4535", borderRadius: "20px", padding: "3px 10px" }}>#{t}</span>)}
              </div>
            )}
          </div>
          <button onClick={async () => { await saveEntries(entries.filter(e => e.id !== selected.id)); setDiaryView("home"); setSelected(null); }}
            style={{ marginTop: "12px", background: "transparent", border: "1.5px solid #e0d4c8", color: "#9a8070", borderRadius: "8px", padding: "7px 14px", fontSize: "13px", cursor: "pointer", fontFamily: "Georgia, serif", transition: "all 0.2s" }}>
            Delete entry
          </button>
        </div>
      )}

      {/* NEW ENTRY */}
      {diaryView === "new" && (
        <div className="diary-slide" style={{ maxWidth: "580px" }}>
          <button onClick={() => setDiaryView("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "#9a8070", fontSize: "14px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "5px", padding: 0, fontFamily: "Georgia, serif" }}>← Back</button>
          <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#2c1f14", marginBottom: "6px" }}>New Entry</h1>
          <p style={{ color: "#9a8070", fontSize: "13px", fontStyle: "italic", marginBottom: "28px" }}>What did you just watch? Tell us everything ✦</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={lbl}>Title *</label>
                <input className="diary-input" style={inp} placeholder="e.g. The Bear" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
              </div>
              <div>
                <label style={lbl}>Season / Episode</label>
                <input className="diary-input" style={inp} placeholder="e.g. Season 2" value={form.season} onChange={e => setForm({...form, season: e.target.value})} />
              </div>
            </div>
            <div>
              <label style={lbl}>Category</label>
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                {DIARY_CATEGORIES.map(c => (
                  <button key={c} onClick={() => setForm({...form, category: c})}
                    style={{ background: form.category === c ? "#2c1f14" : "rgba(255,255,255,0.7)", color: form.category === c ? "#e8d5b7" : "#7a6555", border: "1.5px solid #e0d4c8", borderRadius: "20px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", transition: "all 0.2s" }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label style={lbl}>Your Mood</label>
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                {DIARY_MOODS.map(m => (
                  <button key={m.emoji} onClick={() => setForm({...form, mood: m.emoji, moodLabel: m.label})}
                    style={{ background: form.mood === m.emoji ? "#2c1f14" : "rgba(255,255,255,0.7)", color: form.mood === m.emoji ? "#e8d5b7" : "#7a6555", border: "1.5px solid #e0d4c8", borderRadius: "20px", padding: "6px 12px", fontSize: "13px", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "4px" }}>
                    {m.emoji} {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label style={lbl}>Rating</label>
              <DiaryStarRating value={form.rating} onChange={v => setForm({...form, rating: v})} />
            </div>
            <div>
              <label style={lbl}>Your Thoughts *</label>
              <textarea className="diary-input" style={{...inp, resize: "vertical", minHeight: "120px", lineHeight: "1.7"}}
                placeholder="Write everything you're feeling…"
                value={form.review} onChange={e => setForm({...form, review: e.target.value})} />
            </div>
            <div>
              <label style={lbl}>Tags</label>
              <DiaryTagInput tags={form.tags} setTags={tags => setForm({...form, tags})} />
            </div>
            <button onClick={saveEntry}
              style={{ background: `linear-gradient(135deg, ${accentColor}, #a07040)`, color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontSize: "15px", cursor: "pointer", fontWeight: "600", boxShadow: "0 4px 14px rgba(160,112,64,0.3)", opacity: (!form.title || !form.review) ? 0.5 : 1, transition: "all 0.2s", fontFamily: "Georgia, serif" }}>
              Save to Diary ✦
            </button>
          </div>
        </div>
      )}

      {showMoodSuggester && <MoodSuggester items={nookItems} onClose={() => setShowMoodSuggester(false)} />}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

function RecommendationsSidebar({ items, onEdit, colorScheme }) {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const colors = (getScheme(colorScheme || 'sunkissed').colors);

  const generateRecommendations = async () => {
    if (items.length === 0) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const topRated = items.filter(item => item.rating >= 4).slice(0, 10);
      const recentItems = items.slice(0, 5);
      
      const collectionSummary = {
        topRated: topRated.map(i => ({ title: i.title, author: i.author, type: i.type, rating: i.rating })),
        recent: recentItems.map(i => ({ title: i.title, author: i.author, type: i.type })),
        totalBooks: items.filter(i => i.type === 'books').length,
        totalMovies: items.filter(i => i.type === 'movies').length,
        totalTV: items.filter(i => i.type === 'tv').length,
        totalMusic: items.filter(i => i.type === 'music').length,
      };

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Based on this user's collection, recommend 3 new items they might enjoy. Return ONLY a JSON array with no markdown, preamble, or explanation.

User's collection:
${JSON.stringify(collectionSummary, null, 2)}

Return format (ONLY JSON, nothing else):
[
  {
    "title": "Item title",
    "author": "Creator/author name",
    "type": "books|movies|tv|music",
    "reason": "Brief reason (8 words max)"
  }
]`
            }
          ],
        })
      });

      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("\n");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      
      setRecommendations(parsed);
    } catch (err) {
      setError("Unable to generate recommendations.");
      console.error("Recommendation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="px-3 py-2 text-sm text-gray-600">
        Add stories to get recommendations! 📖
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={generateRecommendations}
        disabled={isLoading}
        className="w-full text-left px-3 py-2 rounded-lg mb-2 hover:bg-white hover:bg-opacity-50 transition text-sm font-medium"
      >
        💫 Recommendations For You
      </button>

      {error && (
        <div className="px-3 py-2 text-xs text-red-600">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="px-3 py-2 text-sm text-gray-600">
          ✨ Generating...
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              onClick={() => onEdit({ 
                title: rec.title, 
                author: rec.author, 
                type: rec.type, 
                coverImage: '', 
                rating: 0, 
                notes: `Recommended: ${rec.reason}`,
                totalUnits: '',
                currentProgress: 0,
                status: 'want-to-watch',
                musicType: 'song'
              })}
              className="rounded-lg p-2 cursor-pointer hover:shadow-md transition text-xs"
              style={{ backgroundColor: colors[index % colors.length] }}
            >
              <div className="font-bold text-gray-800 truncate">{rec.title}</div>
              <div className="text-gray-700 truncate">{rec.author}</div>
              <div className="text-gray-600 italic mt-1">{rec.reason}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WelcomeScreen({ onCreateProfile, authUser }) {
  const [name, setName] = useState(authUser?.name || '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="text-5xl mb-4">🌸</div>
        <h1 className="text-4xl font-bold text-pink-600 mb-2">Welcome to Sun-kissed Shelves</h1>
        <p className="text-gray-500 mb-6">Hey {authUser?.email}! Let's set up your nook.</p>
        <input
          type="text"
          placeholder="What should we call you?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 mb-4"
        />
        <button
          onClick={() => name.trim() && onCreateProfile(name.trim())}
          disabled={!name.trim()}
          className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition disabled:opacity-50 font-semibold"
        >
          Create My Nook ✨
        </button>
      </div>
    </div>
  );
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [signupDone, setSignupDone] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      if (mode === 'signup') {
        if (!name.trim()) { setError('Please enter your name!'); setLoading(false); return; }
        const data = await _auth.signUp(email, password, name.trim());
        // Supabase may require email confirmation
        if (data.user && !data.session && !data.access_token) {
          setSignupDone(true);
        } else if (data.access_token || data.session) {
          await onAuth(_currentUser);
        }
      } else {
        const user = await _auth.signIn(email, password);
        await onAuth(user);
      }
    } catch(e) {
      setError(e.message || 'Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  if (signupDone) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <img src={LOGO_SRC} alt="Sun-kissed Shelves" style={{ width: 100, height: 100, objectFit: 'contain' }} />
          </div>
          <h2 className="text-2xl font-bold text-pink-600 mb-3">Check your email!</h2>
          <p className="text-gray-600 mb-4">We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account, then come back and log in!</p>
          <button onClick={() => { setMode('login'); setSignupDone(false); }} className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition font-semibold">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <img src={LOGO_SRC} alt="Sun-kissed Shelves" style={{ width: 140, height: 140, objectFit: 'contain' }} />
          </div>
          <p style={{ color: '#f48fb1', fontSize: 13, marginTop: 4 }}>Your cozy media tracker</p>
        </div>

        <div className="flex rounded-lg overflow-hidden border border-gray-200 mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-sm font-semibold transition ${mode === 'login' ? 'bg-pink-500 text-white' : 'bg-white text-gray-600 hover:bg-pink-50'}`}
          >Log In</button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2 text-sm font-semibold transition ${mode === 'signup' ? 'bg-pink-500 text-white' : 'bg-white text-gray-600 hover:bg-pink-50'}`}
          >Sign Up</button>
        </div>

        {mode === 'signup' && (
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 mb-3"
          />
        )}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 mb-4"
        />

        {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password}
          className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition disabled:opacity-50 font-semibold"
        >
          {loading ? '...' : mode === 'login' ? 'Log In 🌸' : 'Create Account ✨'}
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-pink-500 font-semibold hover:underline">
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
}

function TopRatedSection({ items, onEdit, colorScheme }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  
  const categories = [
    { type: 'books', label: 'Top Rated Book', emoji: '📚' },
    { type: 'movies', label: 'Top Rated Movie', emoji: '🎬' },
    { type: 'tv', label: 'Top Rated Show', emoji: '📺' },
    { type: 'music', label: 'Top Rated Music', emoji: '🎵' },
  ];

  const getTopRated = (type) => {
    const typeItems = items.filter(item => item.type === type && item.rating > 0);
    if (typeItems.length === 0) return null;
    return typeItems.reduce((max, item) => item.rating > max.rating ? item : max);
  };

  const colors = (getScheme(colorScheme || 'sunkissed').colors);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Top Rated ⭐</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, index) => {
          const topItem = getTopRated(cat.type);
          const bgColor = colors[index % colors.length];
          const isHovered = hoveredCard === cat.type;
          
          return (
            <div
              key={cat.type}
              onMouseEnter={() => setHoveredCard(cat.type)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => topItem && onEdit(topItem)}
              className={`rounded-xl shadow-lg overflow-hidden relative ${topItem ? 'cursor-pointer hover:shadow-xl transition' : ''}`}
              style={{ backgroundColor: bgColor }}
            >
              <div className="aspect-[2/3] flex items-center justify-center relative">
                {topItem?.coverImage ? (
                  <img 
                    src={topItem.coverImage} 
                    alt={topItem.title} 
                    className="w-full h-full object-contain"
                    crossOrigin="anonymous"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-6xl';
                      fallback.textContent = cat.emoji;
                      e.target.parentElement.appendChild(fallback);
                    }}
                  />
                ) : (
                  <span className="text-6xl">{cat.emoji}</span>
                )}
                
                {/* Hover Overlay */}
                {isHovered && topItem && (
                  <div className="absolute inset-0 flex flex-col justify-center p-3 z-10" style={{ backgroundColor: bgColor }}>
                    <div className="bg-white bg-opacity-90 rounded-lg p-3 text-xs">
                      <p className="font-bold text-sm mb-1 text-gray-900">{topItem.title}</p>
                      {topItem.author && <p className="text-sm mb-2 text-gray-800">{topItem.author}</p>}
                      
                      {topItem.notes && (
                        <div className="mb-2">
                          <p className="font-semibold text-gray-800">Notes:</p>
                          <p className="line-clamp-2 text-gray-700">{topItem.notes}</p>
                        </div>
                      )}
                      
                      <div className="mb-1">
                        <StarRating rating={topItem.rating} size="sm" readonly />
                      </div>
                      
                      <p className="text-xs text-gray-600">Added {new Date(topItem.dateAdded).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-3 bg-white bg-opacity-90">
                <p className="text-xs text-gray-500 mb-1">{cat.label}</p>
                {topItem ? (
                  <>
                    <p className="font-bold text-sm truncate">{topItem.title}</p>
                    {topItem.author && <p className="text-xs text-gray-600 truncate">{topItem.author}</p>}
                    <div className="flex items-center gap-1 mt-1">
                      <StarRating rating={topItem.rating} size="sm" readonly />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{new Date(topItem.dateAdded).toLocaleDateString()}</p>
                  </>
                ) : (
                  <p className="text-xs text-gray-400">No rated items yet</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RecommendationsSection({ items, onEdit, colorScheme }) {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const colors = (getScheme(colorScheme || 'sunkissed').colors);

  const generateRecommendations = async () => {
    if (items.length === 0) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Prepare user's collection data
      const topRated = items.filter(item => item.rating >= 4).slice(0, 10);
      const recentItems = items.slice(0, 5);
      
      const collectionSummary = {
        topRated: topRated.map(i => ({ title: i.title, author: i.author, type: i.type, rating: i.rating })),
        recent: recentItems.map(i => ({ title: i.title, author: i.author, type: i.type })),
        totalBooks: items.filter(i => i.type === 'books').length,
        totalMovies: items.filter(i => i.type === 'movies').length,
        totalTV: items.filter(i => i.type === 'tv').length,
        totalMusic: items.filter(i => i.type === 'music').length,
      };

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Based on this user's collection, recommend 6 new items they might enjoy (mix of books, movies, TV shows, and music). Return ONLY a JSON array with no markdown, preamble, or explanation.

User's collection:
${JSON.stringify(collectionSummary, null, 2)}

Return format (ONLY JSON, nothing else):
[
  {
    "title": "Item title",
    "author": "Creator/author name",
    "type": "books|movies|tv|music",
    "reason": "Brief reason why they'd like it (15 words max)"
  }
]`
            }
          ],
        })
      });

      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("\n");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      
      setRecommendations(parsed);
    } catch (err) {
      setError("Unable to generate recommendations. Please try again.");
      console.error("Recommendation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Recommendations For You 💫</h2>
          <p className="text-gray-600 text-sm">Discover your next favorite story</p>
        </div>
        <button
          onClick={generateRecommendations}
          disabled={isLoading}
          className="text-white px-6 py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50 flex items-center gap-2 font-medium"
          style={{ backgroundColor: colors[0] }}
        >
          {isLoading ? "✨ Generating..." : "✨ Get Recommendations"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => {
            const cardColor = colors[index % colors.length];
            
            return (
              <div
                key={index}
                onClick={() => onEdit({ 
                  title: rec.title, 
                  author: rec.author, 
                  type: rec.type, 
                  coverImage: '', 
                  rating: 0, 
                  notes: `Recommended: ${rec.reason}`,
                  relatedItems: '',
                  totalUnits: '',
                  currentProgress: 0,
                  status: 'want-to-watch',
                  musicType: 'song'
                })}
                className="rounded-xl shadow-lg p-4 hover:shadow-xl transition cursor-pointer"
                style={{ backgroundColor: cardColor }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-4xl flex-shrink-0">
                    {rec.type === 'books' && '📚'}
                    {rec.type === 'movies' && '🎬'}
                    {rec.type === 'tv' && '📺'}
                    {rec.type === 'music' && '🎵'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 truncate">{rec.title}</h3>
                    <p className="text-sm text-gray-700 truncate">{rec.author}</p>
                    <p className="text-xs text-gray-600 mt-2 italic">{rec.reason}</p>
                    <p className="text-xs text-gray-500 mt-2">Click to add to your collection →</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && recommendations.length === 0 && (
        <div className="text-center py-12 rounded-xl" style={{ backgroundColor: colors[1] + '40' }}>
          <p className="text-gray-700">Click the button above to get personalized recommendations based on your collection! ✨</p>
        </div>
      )}
    </div>
  );
}

function ItemCard({ item, onEdit, onDelete, onProgressChange, colorScheme, sections, onToggleSection, onToggleStar, shelfView }) {
  const [showOverlay, setShowOverlay] = useState(false);
  const colors = (getScheme(colorScheme || 'sunkissed').colors);
  
  // Use item ID to generate consistent color index for this item
  const getColorForItem = () => {
    const hash = item.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };
  
  const bgColor = getColorForItem();
  const overlayColor = colors[(item.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + 1) % colors.length];

  if (shelfView) {
    // Book spine view
    const heights = ['240px', '220px', '260px', '200px', '250px'];
    const height = heights[item.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % heights.length];
    
    return (
      <div
        className="relative flex-shrink-0 cursor-pointer group"
        style={{ width: '80px', height }}
        onMouseEnter={() => setShowOverlay(true)}
        onMouseLeave={() => setShowOverlay(false)}
        onClick={() => onEdit()}
      >
        <div 
          className="w-full h-full rounded-sm shadow-lg flex items-center justify-center relative overflow-hidden transition-transform hover:scale-105"
          style={{ backgroundColor: bgColor }}
        >
          {/* Book spine text - rotated to read like a real book spine */}
          <div className="absolute inset-0 flex items-center justify-center px-2">
            <div className="transform" style={{ writingMode: 'vertical-rl' }}>
              <p 
                className="text-white font-black text-base text-center whitespace-nowrap overflow-hidden text-ellipsis"
                style={{ 
                  letterSpacing: '0.5px'
                }}
              >
                {item.title}
              </p>
              {item.author && (
                <p 
                  className="text-white text-sm font-bold opacity-90 mt-2"
                >
                  {item.author}
                </p>
              )}
            </div>
          </div>
          
          {/* Star badge */}
          {item.starred && (
            <div className="absolute top-2 right-2 z-10">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            </div>
          )}
        </div>

        {/* Hover overlay */}
        {showOverlay && (
          <div 
            className="absolute inset-0 flex flex-col justify-between p-2 z-30 rounded-sm"
            style={{ backgroundColor: overlayColor }}
          >
            <div className="flex justify-between">
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleStar(item.id); }} 
                className="p-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800"
              >
                <Star className={`w-3 h-3 ${item.starred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(); }} 
                className="p-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
            
            <div className="text-center">
              <p className="text-white text-xs font-bold line-clamp-2">{item.title}</p>
              {item.author && <p className="text-white text-xs opacity-90">{item.author}</p>}
              {item.rating > 0 && (
                <div className="flex justify-center mt-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-2 h-2 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Original grid view (keep as fallback)
  return (
    <div
      className="relative group"
      onMouseEnter={() => setShowOverlay(true)}
      onMouseLeave={() => setShowOverlay(false)}
    >
      <div className="aspect-[2/3] rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105 relative" style={{ backgroundColor: bgColor }}>
        {item.coverImage ? (
          <img 
            src={item.coverImage} 
            alt={item.title} 
            className="w-full h-full object-contain relative z-10"
            crossOrigin="anonymous"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = document.createElement('div');
              fallback.className = 'w-full h-full flex items-center justify-center text-6xl absolute inset-0';
              fallback.textContent = EMOJIS[item.type];
              e.target.parentElement.appendChild(fallback);
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {EMOJIS[item.type]}
          </div>
        )}
        
        {/* Progress Badge */}
        {(item.type === 'books' || item.type === 'tv') && item.totalUnits && (
          <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-bold shadow z-20">
            {item.currentProgress || 0}/{item.totalUnits}
          </div>
        )}

        {/* Hover Overlay */}
        {showOverlay && (
          <div 
            className="absolute inset-0 flex flex-col justify-between p-3 z-30"
            style={{ 
              backgroundColor: overlayColor,
              backdropFilter: 'blur(2px)'
            }}
          >
            <div className="flex justify-between">
              <div className="flex gap-1">
                <button onClick={onEdit} className="p-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onToggleStar(item.id); }} 
                  className="p-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800"
                >
                  <Star className={`w-4 h-4 ${item.starred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                </button>
              </div>
              <button onClick={onDelete} className="p-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 flex flex-col justify-center text-xs overflow-y-auto bg-white bg-opacity-80 rounded-lg p-2 my-2">
              <p className="font-bold text-sm mb-1 text-gray-900">{item.title}</p>
              {item.author && <p className="text-sm mb-2 text-gray-800">{item.author}</p>}
              
              {sections.length > 0 && (
                <div className="mb-2 pb-2 border-b border-gray-300">
                  <p className="font-semibold mb-1 text-gray-800 text-xs">Sections:</p>
                  <div className="space-y-1">
                    {sections.map(section => (
                      <label key={section.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={(item.sections || []).includes(section.id)}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleItemSection(item.id, section.id);
                          }}
                          className="w-3 h-3 rounded accent-pink-500"
                        />
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: section.color }}
                        ></span>
                        <span className="text-xs text-gray-700">{section.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              
              {item.notes && (
                <div className="mb-2">
                  <p className="font-semibold mb-1 text-gray-800">Notes:</p>
                  <p className="line-clamp-3 text-gray-700">{item.notes}</p>
                </div>
              )}
              
              <div className="mb-1">
                <StarRating rating={item.rating} size="sm" readonly />
              </div>
              
              {item.type === 'movies' && (
                <p className="text-xs text-gray-700">Status: {item.status === 'want-to-watch' ? 'Want to Watch' : 'Completed'}</p>
              )}
              
              {item.type === 'music' && (
                <p className="text-xs text-gray-700">Type: {item.musicType === 'song' ? 'Song' : item.musicType === 'album' ? 'Album' : 'Artist'}</p>
              )}
              
              <p className="text-xs text-gray-600 mt-2">Added {new Date(item.dateAdded).toLocaleDateString()}</p>
            </div>

            {(item.type === 'books' || item.type === 'tv') && item.totalUnits && (
              <div className="flex gap-2 justify-center">
                <button onClick={(e) => { e.stopPropagation(); onProgressChange(-1); }} className="px-3 py-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); onProgressChange(1); }} className="px-3 py-1 bg-white bg-opacity-70 rounded hover:bg-opacity-90 transition text-gray-800">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-2">
        <p className="font-bold text-sm truncate">{item.title}</p>
        {item.author && <p className="text-xs text-gray-600 truncate">{item.author}</p>}
      </div>
    </div>
  );
}

function AddEditForm({ item, onSave, onClose, sections }) {
  const [formData, setFormData] = useState(item || {
    title: '',
    coverImage: '',
    type: 'books',
    author: '',
    rating: 0,
    notes: '',
    totalUnits: '',
    currentProgress: 0,
    status: 'want-to-watch',
    musicType: 'song',
    sections: [],
  });

  const handleSubmit = () => {
    if (formData.title) {
      onSave(formData);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey && formData.title) {
      handleSubmit();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full h-[96vh] flex flex-col" onKeyDown={handleKeyPress}>
        <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-2xl font-bold text-pink-600">{item ? 'Edit Story' : 'Add New Story'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-scroll p-4 space-y-3" style={{ maxHeight: 'calc(96vh - 180px)' }}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter title"
              autoFocus
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
            <input
              type="text"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              placeholder="Paste any image URL (jpg, png, webp, etc.)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {formData.coverImage && (
              <div className="mt-2">
                <div className="w-32 aspect-[2/3] rounded-lg overflow-hidden bg-gray-100">
                  <img 
                    src={formData.coverImage} 
                    alt="Preview" 
                    className="w-full h-full object-contain"
                    crossOrigin="anonymous"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-xs text-gray-500 p-2">Image preview unavailable (but will still work in your collection)</div>';
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            >
              <option value="books">Book</option>
              <option value="movies">Movie</option>
              <option value="tv">TV Show</option>
              <option value="music">Music</option>
            </select>
          </div>

          {sections && sections.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Add to Sections</label>
              <div className="space-y-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                {sections.map(section => (
                  <label key={section.id} className="flex items-center gap-2 cursor-pointer hover:bg-white p-2 rounded transition">
                    <input
                      type="checkbox"
                      checked={(formData.sections || []).includes(section.id)}
                      onChange={(e) => {
                        const currentSections = formData.sections || [];
                        const newSections = e.target.checked
                          ? [...currentSections, section.id]
                          : currentSections.filter(s => s !== section.id);
                        setFormData({ ...formData, sections: newSections });
                      }}
                      className="w-4 h-4 rounded accent-pink-500"
                    />
                    <span 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: section.color }}
                    ></span>
                    <span className="text-sm text-gray-700 font-medium">{section.name}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">Select which sections this story belongs to</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.type === 'music' ? 'Artist' : 'Author/Creator'}
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder={formData.type === 'music' ? 'Enter artist name' : 'Enter author/creator name'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          {formData.type === 'music' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Music Type</label>
              <select
                value={formData.musicType}
                onChange={(e) => setFormData({ ...formData, musicType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="song">Song</option>
                <option value="album">Album</option>
                <option value="artist">Artist</option>
              </select>
            </div>
          )}

          {formData.type === 'movies' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="want-to-watch">Want to Watch</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}

          {(formData.type === 'books' || formData.type === 'tv') && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total {formData.type === 'books' ? 'Pages' : 'Episodes'}
                </label>
                <input
                  type="number"
                  value={formData.totalUnits}
                  onChange={(e) => setFormData({ ...formData, totalUnits: parseInt(e.target.value) || '' })}
                  placeholder={`Enter total ${formData.type === 'books' ? 'pages' : 'episodes'}`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
              
              {formData.totalUnits && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Progress: {formData.currentProgress || 0} / {formData.totalUnits}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={formData.totalUnits}
                    value={formData.currentProgress || 0}
                    onChange={(e) => setFormData({ ...formData, currentProgress: parseInt(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0</span>
                    <span>{formData.totalUnits}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
            <StarRating rating={formData.rating} onChange={(rating) => setFormData({ ...formData, rating })} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              placeholder="Add your thoughts, quotes, or reminders..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>
        </div>

        <div className="flex gap-3 p-4 border-t-2 border-gray-300 bg-white flex-shrink-0 shadow-lg">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border-2 border-gray-400 rounded-lg hover:bg-gray-100 transition font-medium text-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!formData.title}
            className="flex-1 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg shadow-md"
          >
            {item ? '✓ Update Story' : '✓ Add Story'}
          </button>
          <div className="absolute bottom-20 right-8 text-xs text-gray-400">
            Press Ctrl+Enter to submit
          </div>
        </div>
      </div>
    </div>
  );
}

function StarRating({ rating, onChange, readonly, size = 'md' }) {
  const sizes = { sm: 'w-3 h-3', md: 'w-5 h-5', lg: 'w-6 h-6' };
  
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => !readonly && onChange(star)}
          disabled={readonly}
          className={readonly ? '' : 'hover:scale-110 transition'}
        >
          <Star
            className={`${sizes[size]} ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        </button>
      ))}
    </div>
  );
}

function ProfileSelector({ profiles, currentProfile, onSwitch, onDelete, onCreate, onUpdateColorScheme, onClose }) {
  const [newProfileName, setNewProfileName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(null);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-pink-600">Profiles</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 mb-4">
          {profiles.map(profile => (
            <div key={profile.id}>
              <div
                className={`flex items-center justify-between p-3 rounded-lg border-2 ${
                  currentProfile.id === profile.id ? 'border-pink-500 bg-pink-50' : 'border-gray-200'
                }`}
              >
                <button onClick={() => onSwitch(profile)} className="flex-1 text-left font-medium">
                  {profile.name}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowColorPicker(showColorPicker === profile.id ? null : profile.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                    title="Change color scheme"
                  >
                    <div 
                      className="w-5 h-5 rounded-full border-2 border-gray-300"
                      style={{ background: `linear-gradient(135deg, ${getScheme(profile.colorScheme || 'sunkissed').colors[0]}, ${getScheme(profile.colorScheme || 'sunkissed').colors[2]})` }}
                    ></div>
                  </button>
                  {profiles.length > 1 && (
                    <button
                      onClick={() => {
                        if (confirm(`Delete profile "${profile.name}"? This will remove all their stories.`)) {
                          onDelete(profile.id);
                        }
                      }}
                      className="p-2 hover:bg-red-100 rounded-lg text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              {showColorPicker === profile.id && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-medium text-gray-700 mb-2">Choose Color Scheme:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(COLOR_SCHEMES).map(([key, cs]) => (
                      <button
                        key={key}
                        onClick={() => {
                          onUpdateColorScheme(profile.id, key);
                          setShowColorPicker(null);
                        }}
                        className={`p-2 rounded-lg border-2 hover:border-pink-400 transition ${
                          (profile.colorScheme || 'sunkissed') === key ? 'border-pink-500 bg-pink-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex gap-1 mb-1">
                          {cs.colors.slice(0, 3).map((color, i) => (
                            <div
                              key={i}
                              className="w-8 h-8 rounded"
                              style={{ backgroundColor: color }}
                            ></div>
                          ))}
                        </div>
                        <p className="text-xs font-medium text-gray-700">{cs.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {showCreateForm ? (
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Profile name"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewProfileName('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newProfileName.trim()) {
                    onCreate(newProfileName.trim());
                    setNewProfileName('');
                    setShowCreateForm(false);
                  }
                }}
                className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
              >
                Create
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowCreateForm(true)}
            className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-pink-400 hover:bg-pink-50 transition text-gray-600"
          >
            + New Profile
          </button>
        )}
      </div>
    </div>
  );
}

function MagazineModal({ onSubscribe, onClose }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubscribe = async () => {
    if (email.trim() && email.includes('@')) {
      // Send welcome email
      const emailData = {
        to: email,
        from: 'hello@storynook.com',
        subject: '🎉 Welcome to Sun-kissed Shelves - You\'re Now an Exclusive Nook Member!',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #fce7f3 0%, #f3e8ff 100%);">
            <div style="background: white; border-radius: 16px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h1 style="color: #ec4899; font-size: 28px; margin-bottom: 10px;">🌸 Welcome to Sun-kissed Shelves!</h1>
              <h2 style="color: #9333ea; font-size: 20px; margin-bottom: 20px;">You're Now an Exclusive Nook Member</h2>
              
              <p style="font-size: 16px; color: #374151; margin-bottom: 20px;">
                ${name ? `Hi ${name}!` : 'Hi there!'} 
              </p>
              
              <p style="font-size: 16px; color: #374151; margin-bottom: 20px;">
                Thank you for joining our exclusive community! We're thrilled to have you as an <strong>Exclusive Nook Member (ENM)</strong>. 
              </p>
              
              <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 8px;">
                <h3 style="color: #92400e; margin-top: 0;">📬 Your ENM Perks:</h3>
                <ul style="color: #78350f; line-height: 1.8;">
                  <li><strong>Weekly Sun-kissed Shelves Magazine</strong> - Curated content delivered every Monday</li>
                  <li><strong>Personalized Recommendations</strong> - AI-powered suggestions based on your taste</li>
                  <li><strong>Reading Challenges</strong> - Fun goals with community badges</li>
                  <li><strong>Early Access</strong> - Be the first to try new features</li>
                  <li><strong>Exclusive Book Club</strong> - Join monthly discussions</li>
                  <li><strong>Pre-Saves</strong> - Get notified about upcoming releases</li>
                </ul>
              </div>
              
              <p style="font-size: 16px; color: #374151; margin-bottom: 20px;">
                Your first weekly magazine will arrive next Monday at <strong>${email}</strong>
              </p>
              
              <p style="font-size: 14px; color: #6b7280; margin-top: 30px;">
                Happy reading! 📚<br>
                The Sun-kissed Shelves Team
              </p>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
              
              <p style="font-size: 12px; color: #9ca3af; text-align: center;">
                You're receiving this because you subscribed to Sun-kissed Shelves Magazine.<br>
                Want to unsubscribe? Reply to this email with "unsubscribe"
              </p>
            </div>
          </div>
        `
      };

      // Log the email (in a real app, this would call an email API)
      console.log('📧 Sending welcome email:', emailData);
      
      // Simulate email being sent
      try {
        // In production, you'd call your email service API here:
        // await fetch('https://api.youremailvice.com/send', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(emailData)
        // });
        
        onSubscribe(email);
        onClose();
        alert('🎉 Welcome, Exclusive Nook Member!\n\n✅ Subscription confirmed!\n📧 Check your email at ' + email + '\n\nYou\'ll receive:\n• Welcome email (arriving now!)\n• Weekly Magazine (every Monday)\n• Personalized recommendations\n• Early access & more!');
      } catch (error) {
        alert('Subscription successful! Check ' + email + ' for your welcome email.');
        onSubscribe(email);
        onClose();
      }
    } else {
      alert('Please enter a valid email address');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-2xl max-w-lg w-full p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">📰 Sun-kissed Shelves Magazine</h2>
          <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-50 rounded-lg"><X className="w-5 h-5 text-gray-600" /></button>
        </div>
        <div className="space-y-4 mb-6">
          <p className="text-gray-700 font-medium">Join thousands of Exclusive Nook Members getting weekly content delivered to their inbox!</p>
          <div className="bg-white rounded-lg p-4 space-y-2">
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Weekly Sun-kissed Shelves Magazine</strong> delivered to your email</p></div>
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Personalized recommendations</strong> based on your reading history</p></div>
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Reading challenges</strong> with fun goals</p></div>
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Early access</strong> to new Sun-kissed Shelves features</p></div>
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Exclusive book club</strong> discussions</p></div>
            <div className="flex items-start gap-2"><span className="text-pink-500 font-bold">✓</span><p className="text-sm text-gray-700"><strong>Pre-saves</strong> for new and upcoming media</p></div>
          </div>
        </div>
        <div className="space-y-3 mb-6">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Name (Optional)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" /></div>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-white transition font-medium">Maybe Later</button>
          <button onClick={handleSubscribe} className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:from-pink-600 hover:to-purple-600 transition font-bold shadow-lg">Subscribe Free! 🎉</button>
        </div>
        <p className="text-xs text-gray-500 text-center mt-4">Free forever. Unsubscribe anytime. We respect your privacy. 🌸</p>
      </div>
    </div>
  );
}

function BackgroundModal({ currentBackground, onSave, onClose }) {
  const [bgUrl, setBgUrl] = useState(currentBackground || '');
  const [preview, setPreview] = useState(currentBackground || '');
  const [imageError, setImageError] = useState(false);

  const handleUrlChange = (url) => {
    setBgUrl(url);
    setImageError(false);
    
    // Try to extract direct image URL from Pinterest
    if (url.includes('pinterest.com') || url.includes('pinimg.com')) {
      // If it's a Pinterest page, try to find the image
      if (url.includes('/pin/')) {
        alert('Pinterest URLs don\'t work directly. Please:\n1. Right-click the image on Pinterest\n2. Select "Open image in new tab"\n3. Copy the URL from the new tab (should end in .jpg or .png)');
        setPreview('');
      } else if (url.includes('pinimg.com')) {
        // This is already a direct Pinterest image URL
        setPreview(url);
      }
    } else {
      setPreview(url);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full h-[85vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-2xl font-bold text-pink-600">Custom Background</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-scroll p-4 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Background Image URL</label>
            <input
              type="text"
              value={bgUrl}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              autoFocus
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <p className="text-xs text-gray-500 mt-1">Paste a direct image URL (ending in .jpg, .png, .webp, etc.)</p>
          </div>

          {preview && preview.trim() !== '' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
              <div className="relative">
                <div 
                  className="w-full h-64 rounded-lg border-2 border-gray-300"
                  style={{ 
                    backgroundImage: imageError ? 'none' : `url("${preview}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: imageError ? '#fee' : 'transparent'
                  }}
                >
                  {imageError ? (
                    <div className="w-full h-full flex items-center justify-center p-4">
                      <div className="text-center">
                        <p className="text-red-600 font-semibold mb-2">❌ Image failed to load</p>
                        <p className="text-sm text-red-500">This URL might not be a direct image link or doesn't allow hotlinking.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-black bg-opacity-20 flex items-center justify-center">
                      <p className="text-white text-sm bg-black bg-opacity-50 px-3 py-1 rounded">This is how your background will look</p>
                    </div>
                  )}
                </div>
                {/* Hidden image to test if it loads */}
                <img 
                  src={preview} 
                  onError={() => setImageError(true)}
                  onLoad={() => setImageError(false)}
                  style={{ display: 'none' }}
                  alt=""
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">URL: {preview}</p>
            </div>
          )}

          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
            <p className="text-sm font-semibold text-yellow-900 mb-2">📌 Pinterest Images:</p>
            <ol className="text-xs text-yellow-800 space-y-1">
              <li>1. Find your image on Pinterest</li>
              <li>2. Right-click the image → "Open image in new tab"</li>
              <li>3. Copy the URL from the new tab's address bar</li>
              <li>4. Make sure it ends in .jpg or .png</li>
              <li>5. Paste it here!</li>
            </ol>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-900 mb-2">💡 Other great sources:</p>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline">Unsplash.com</a> - Free high-quality photos</li>
              <li>• <a href="https://pexels.com" target="_blank" rel="noopener noreferrer" className="underline">Pexels.com</a> - Free stock photos</li>
              <li>• Make sure the URL ends in .jpg, .png, or .webp</li>
              <li>• Lighter/softer images work best so text stays readable</li>
            </ul>
          </div>

          {currentBackground && (
            <button
              onClick={() => {
                onSave(null);
                onClose();
              }}
              className="w-full px-4 py-2 bg-red-100 text-red-700 border border-red-300 rounded-lg hover:bg-red-200 transition"
            >
              🗑️ Remove Current Background
            </button>
          )}
        </div>

        <div className="flex gap-3 p-4 border-t-2 border-gray-300 bg-white flex-shrink-0 shadow-lg">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border-2 border-gray-400 rounded-lg hover:bg-gray-100 transition font-medium text-lg"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (!imageError && bgUrl) {
                onSave(bgUrl || null);
                onClose();
              } else if (imageError) {
                alert('Please use a different image URL - this one failed to load.');
              }
            }}
            disabled={imageError && bgUrl}
            className="flex-1 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-bold text-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ✓ Apply Background
          </button>
        </div>
      </div>
    </div>
  );
}

function GoalsModal({ yearlyGoal, onSave, onClose }) {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(yearlyGoal?.year || currentYear);
  const [target, setTarget] = useState(yearlyGoal?.target || 50);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-pink-600">Set Yearly Goal</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select value={year} onChange={(e) => setYear(parseInt(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400">
              <option value={currentYear - 1}>{currentYear - 1}</option>
              <option value={currentYear}>{currentYear}</option>
              <option value={currentYear + 1}>{currentYear + 1}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Books to Read: {target}</label>
            <input type="range" min="1" max="200" value={target} onChange={(e) => setTarget(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500" />
            <div className="flex justify-between text-xs text-gray-500 mt-1"><span>1</span><span>200</span></div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">Cancel</button>
          <button onClick={() => { onSave({ year, target }); onClose(); }} className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition">Save Goal</button>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Story?</h3>
        <p className="text-gray-600 mb-6">This action cannot be undone.</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionForm({ onSave, onClose, colorScheme }) {
  const [sectionName, setSectionName] = useState('');
  const [sectionColor, setSectionColor] = useState((getScheme(colorScheme || 'sunkissed').colors)[0]);
  const colors = (getScheme(colorScheme || 'sunkissed').colors);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-pink-600">New Section</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section Name *</label>
            <input
              type="text"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
              placeholder="e.g., Currently Watching, Want to Read"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Section Color</label>
            <div className="grid grid-cols-6 gap-2">
              {colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSectionColor(color)}
                  className={`w-10 h-10 rounded-lg transition ${
                    sectionColor === color ? 'ring-2 ring-pink-500 ring-offset-2' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: color }}
                ></button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (sectionName.trim()) {
                onSave(sectionName.trim(), sectionColor);
                onClose();
              }
            }}
            disabled={!sectionName.trim()}
            className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition disabled:opacity-50"
          >
            Create Section
          </button>
        </div>
      </div>
    </div>
  );
}


