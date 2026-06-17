import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export interface Donation {
  id: string;
  donor: string;
  item: string;
  category: 'meal' | 'produce' | 'bakery' | 'canned' | 'water' | 'medical';
  quantity: number; // e.g. in kg or meals
  location: string;
  coordinates: { x: number; y: number }; // percentage on the mock map (0 to 100)
  status: 'available' | 'assigned' | 'transit' | 'delivered';
  timestamp: string;
  image?: string;
  aiSuggestedPackaging?: string;
  urgency: 'normal' | 'high' | 'critical';
}

export interface Request {
  id: string;
  ngo: string;
  item: string;
  category: 'meal' | 'produce' | 'bakery' | 'canned' | 'water' | 'medical';
  quantityNeeded: number;
  location: string;
  coordinates: { x: number; y: number };
  status: 'pending' | 'assigned' | 'transit' | 'fulfilled';
  assignedVolunteerId?: string;
  timestamp: string;
  urgency: 'normal' | 'high' | 'critical';
}

export interface VolunteerTask {
  id: string;
  donationId?: string;
  requestId?: string;
  type: 'rescue' | 'delivery' | 'disaster-sos';
  fromName: string;
  fromAddress: string;
  toName: string;
  toAddress: string;
  item: string;
  quantity: string;
  status: 'available' | 'accepted' | 'transit' | 'completed';
  rewardPoints: number;
  estimatedTime: string; // e.g. "12 mins"
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  maxCapacity: number;
  warehouse: string;
  status: 'critical' | 'low' | 'adequate' | 'full';
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'sos';
  duration?: number;
}

export interface Hotspot {
  id: string;
  name: string;
  type: 'donation' | 'demand' | 'disaster';
  coordinates: { x: number; y: number };
  details: string;
  severity?: 'low' | 'medium' | 'high';
  value: string;
}

interface AppContextType {
  view: 'landing' | 'dashboard';
  setView: (view: 'landing' | 'dashboard') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  disasterMode: boolean;
  setDisasterMode: (mode: boolean) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  donations: Donation[];
  addDonation: (donation: Omit<Donation, 'id' | 'timestamp' | 'status'>) => void;
  updateDonationStatus: (id: string, status: Donation['status']) => void;
  requests: Request[];
  addRequest: (request: Omit<Request, 'id' | 'timestamp' | 'status'>) => void;
  updateRequestStatus: (id: string, status: Request['status']) => void;
  tasks: VolunteerTask[];
  acceptTask: (taskId: string) => void;
  updateTaskStatus: (taskId: string, status: VolunteerTask['status']) => void;
  inventory: InventoryItem[];
  updateInventoryQuantity: (id: string, quantity: number) => void;
  toasts: Toast[];
  showToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
  volunteerPoints: number;
  addPoints: (points: number) => void;
  completedTasksCount: number;
  activeHotspots: Hotspot[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Preset Mock Coordinates on our SVG Heatmap grid (0-100 x, 0-100 y)
const initialDonations: Donation[] = [
  {
    id: 'don-1',
    donor: 'Grand Central Bakery',
    item: 'Assorted Sourdough & Pastries',
    category: 'bakery',
    quantity: 45,
    location: 'Downtown Market Area',
    coordinates: { x: 30, y: 45 },
    status: 'available',
    timestamp: '10 mins ago',
    urgency: 'normal',
    aiSuggestedPackaging: 'Paper bags inside plastic crates to prevent moisture accumulation.'
  },
  {
    id: 'don-2',
    donor: 'The Ritz Hotel',
    item: 'Gourmet Hot Meal Trays (Rice & Chicken)',
    category: 'meal',
    quantity: 60,
    coordinates: { x: 55, y: 35 },
    location: 'Plaza Financial Center',
    status: 'transit',
    timestamp: '25 mins ago',
    urgency: 'high',
    aiSuggestedPackaging: 'Insulated thermal boxes. Consume within 3 hours.'
  },
  {
    id: 'don-3',
    donor: 'Green Grocers Inc.',
    item: 'Fresh Organic Produce Crates',
    category: 'produce',
    quantity: 50,
    coordinates: { x: 42, y: 68 },
    location: 'Metro Green Hub',
    status: 'available',
    timestamp: '1 hour ago',
    urgency: 'normal',
    aiSuggestedPackaging: 'Aerated plastic crates. Store at 10-15°C.'
  }
];

const initialRequests: Request[] = [
  {
    id: 'req-1',
    ngo: 'Safe Haven Community Shelter',
    item: 'Ready-to-eat warm dinners',
    category: 'meal',
    quantityNeeded: 80,
    location: 'Eastside Mission St',
    coordinates: { x: 70, y: 55 },
    status: 'pending',
    timestamp: 'Just now',
    urgency: 'high'
  },
  {
    id: 'req-2',
    ngo: 'Children First Foundation',
    item: 'Fresh fruits and juices',
    category: 'produce',
    quantityNeeded: 50,
    location: 'South Valley Youth Center',
    coordinates: { x: 25, y: 80 },
    status: 'assigned',
    timestamp: '30 mins ago',
    urgency: 'normal'
  }
];

const initialTasks: VolunteerTask[] = [
  {
    id: 'task-1',
    donationId: 'don-1',
    type: 'rescue',
    fromName: 'Grand Central Bakery',
    fromAddress: 'Downtown Market Area',
    toName: 'Safe Haven Community Shelter',
    toAddress: 'Eastside Mission St',
    item: 'Sourdough & Pastries (45 kg)',
    quantity: '45 kg',
    status: 'available',
    rewardPoints: 120,
    estimatedTime: '15 mins'
  },
  {
    id: 'task-2',
    donationId: 'don-2',
    type: 'delivery',
    fromName: 'The Ritz Hotel',
    fromAddress: 'Plaza Financial Center',
    toName: 'Safe Haven Community Shelter',
    toAddress: 'Eastside Mission St',
    item: 'Gourmet Hot Meal Trays (60 meals)',
    quantity: '60 meals',
    status: 'transit',
    rewardPoints: 180,
    estimatedTime: '8 mins'
  },
  {
    id: 'task-3',
    requestId: 'req-2',
    type: 'delivery',
    fromName: 'Green Grocers Inc.',
    fromAddress: 'Metro Green Hub',
    toName: 'Children First Foundation',
    toAddress: 'South Valley Youth Center',
    item: 'Fresh Produce (50 kg)',
    quantity: '50 kg',
    status: 'available',
    rewardPoints: 100,
    estimatedTime: '22 mins'
  }
];

const initialInventory: InventoryItem[] = [
  { id: 'inv-1', name: 'Fresh Drinking Water (Liters)', category: 'water', quantity: 1200, maxCapacity: 5000, warehouse: 'Central Hub-A', status: 'adequate' },
  { id: 'inv-2', name: 'Emergency Meal Kits (MRE)', category: 'canned', quantity: 240, maxCapacity: 2000, warehouse: 'Central Hub-A', status: 'low' },
  { id: 'inv-3', name: 'First Aid Trauma Packs', category: 'medical', quantity: 45, maxCapacity: 500, warehouse: 'Eastside Depot', status: 'critical' },
  { id: 'inv-4', name: 'Blankets & Sleeping Bags', category: 'canned', quantity: 800, maxCapacity: 1000, warehouse: 'Eastside Depot', status: 'adequate' },
  { id: 'inv-5', name: 'Canned Beans & Vegetables', category: 'canned', quantity: 1500, maxCapacity: 3000, warehouse: 'North Storage Wing', status: 'adequate' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState<string>('donor');
  const [disasterMode, setDisasterMode] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [tasks, setTasks] = useState<VolunteerTask[]>(initialTasks);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [volunteerPoints, setVolunteerPoints] = useState<number>(340);
  const [completedTasksCount, setCompletedTasksCount] = useState<number>(4);

  // Sync theme with document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [theme]);

  // Disaster Mode side-effects: inject emergency records and trigger emergency alert notifications
  useEffect(() => {
    if (disasterMode) {
      showToast('⚠️ EMERGENCY STATE ACTIVATED: Resource flows shifted to SOS responses!', 'sos');
      
      // Inject disaster SOS donation and request
      const emergencyDonation: Donation = {
        id: 'don-sos-1',
        donor: 'Municipal Waterworks',
        item: 'Emergency Potable Water Truck',
        category: 'water',
        quantity: 5000,
        location: 'Zone-3 Extraction Point',
        coordinates: { x: 45, y: 20 },
        status: 'available',
        timestamp: 'Just now',
        urgency: 'critical',
        aiSuggestedPackaging: 'Secured tankers with active chlorine and pH monitoring.'
      };

      const emergencyRequest: Request = {
        id: 'req-sos-1',
        ngo: 'Red Cross Disaster Base Alpha',
        item: 'Emergency Medical Trauma Supplies',
        category: 'medical',
        quantityNeeded: 200,
        location: 'Sector-4 Flooded Zone',
        coordinates: { x: 48, y: 78 },
        status: 'pending',
        timestamp: '1 min ago',
        urgency: 'critical'
      };

      const emergencyTask: VolunteerTask = {
        id: 'task-sos-1',
        requestId: 'req-sos-1',
        type: 'disaster-sos',
        fromName: 'Eastside Depot (Medical)',
        fromAddress: 'Eastside Depot',
        toName: 'Red Cross Disaster Base Alpha',
        toAddress: 'Sector-4 Flooded Zone',
        item: 'Trauma Supplies (200 kits)',
        quantity: '200 kits',
        status: 'available',
        rewardPoints: 350,
        estimatedTime: '5 mins'
      };

      setDonations(prev => [emergencyDonation, ...prev.filter(d => d.id !== 'don-sos-1')]);
      setRequests(prev => [emergencyRequest, ...prev.filter(r => r.id !== 'req-sos-1')]);
      setTasks(prev => [emergencyTask, ...prev.filter(t => t.id !== 'task-sos-1')]);
    } else {
      // Clean up emergency records when Disaster Mode is deactivated
      setDonations(prev => prev.filter(d => d.id !== 'don-sos-1'));
      setRequests(prev => prev.filter(r => r.id !== 'req-sos-1'));
      setTasks(prev => prev.filter(t => t.id !== 'task-sos-1'));
      showToast('Normal operations restored. Thank you for your support.', 'success');
    }
  }, [disasterMode]);

  const showToast = (message: string, type: Toast['type']) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addDonation = (newDon: Omit<Donation, 'id' | 'timestamp' | 'status'>) => {
    const donation: Donation = {
      ...newDon,
      id: `don-${Math.random().toString(36).substring(2, 7)}`,
      status: 'available',
      timestamp: 'Just now'
    };

    setDonations(prev => [donation, ...prev]);
    showToast(`🎉 Food Rescue Created: ${donation.item}!`, 'success');

    // Automatically create a corresponding volunteer delivery task!
    const newTask: VolunteerTask = {
      id: `task-gen-${Math.random().toString(36).substring(2, 7)}`,
      donationId: donation.id,
      type: 'rescue',
      fromName: donation.donor,
      fromAddress: donation.location,
      toName: 'Central Holding Hub',
      toAddress: 'Hub Annex Center',
      item: donation.item,
      quantity: `${donation.quantity} kg`,
      status: 'available',
      rewardPoints: Math.floor(donation.quantity * 2.5) + 50,
      estimatedTime: `${Math.floor(Math.random() * 20) + 10} mins`
    };

    setTasks(prev => [newTask, ...prev]);
  };

  const updateDonationStatus = (id: string, status: Donation['status']) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, status } : d));
  };

  const addRequest = (newReq: Omit<Request, 'id' | 'timestamp' | 'status'>) => {
    const request: Request = {
      ...newReq,
      id: `req-${Math.random().toString(36).substring(2, 7)}`,
      status: 'pending',
      timestamp: 'Just now'
    };

    setRequests(prev => [request, ...prev]);
    showToast(`📦 NGO request posted for ${request.item}`, 'info');

    // Create corresponding volunteer delivery task
    const newTask: VolunteerTask = {
      id: `task-gen-${Math.random().toString(36).substring(2, 7)}`,
      requestId: request.id,
      type: 'delivery',
      fromName: 'Central Storage Hub',
      fromAddress: 'Central Hub-A',
      toName: request.ngo,
      toAddress: request.location,
      item: request.item,
      quantity: `${request.quantityNeeded} units`,
      status: 'available',
      rewardPoints: Math.floor(request.quantityNeeded * 3) + 60,
      estimatedTime: `${Math.floor(Math.random() * 15) + 8} mins`
    };

    setTasks(prev => [newTask, ...prev]);
  };

  const updateRequestStatus = (id: string, status: Request['status']) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const acceptTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        showToast(`🚚 Task accepted! Route optimized. Destination: ${t.toName}`, 'info');
        // Update corresponding donation/request status
        if (t.donationId) updateDonationStatus(t.donationId, 'transit');
        if (t.requestId) updateRequestStatus(t.requestId, 'transit');
        return { ...t, status: 'transit' };
      }
      return t;
    }));
  };

  const updateTaskStatus = (taskId: string, status: VolunteerTask['status']) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        if (status === 'completed') {
          showToast(`🏆 Delivery Complete! +${t.rewardPoints} XP Gained!`, 'success');
          setVolunteerPoints(p => p + t.rewardPoints);
          setCompletedTasksCount(c => c + 1);
          if (t.donationId) updateDonationStatus(t.donationId, 'delivered');
          if (t.requestId) updateRequestStatus(t.requestId, 'fulfilled');
        } else if (status === 'transit') {
          if (t.donationId) updateDonationStatus(t.donationId, 'transit');
          if (t.requestId) updateRequestStatus(t.requestId, 'transit');
        }
        return { ...t, status };
      }
      return t;
    }));
  };

  const updateInventoryQuantity = (id: string, quantity: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const percentage = (quantity / item.maxCapacity) * 100;
        let status: InventoryItem['status'] = 'adequate';
        if (percentage < 10) status = 'critical';
        else if (percentage < 25) status = 'low';
        else if (percentage > 90) status = 'full';

        return { ...item, quantity, status };
      }
      return item;
    }));
  };

  const addPoints = (points: number) => {
    setVolunteerPoints(prev => prev + points);
  };

  // Compile active hotspots dynamically based on donations, requests, and emergency scenarios
  const activeHotspots: Hotspot[] = [
    ...donations
      .filter(d => d.status === 'available')
      .map(d => ({
        id: d.id,
        name: d.donor,
        type: 'donation' as const,
        coordinates: d.coordinates,
        details: `${d.item} (${d.quantity} units)`,
        value: `${d.quantity} units`
      })),
    ...requests
      .filter(r => r.status === 'pending')
      .map(r => ({
        id: r.id,
        name: r.ngo,
        type: 'demand' as const,
        coordinates: r.coordinates,
        details: `Requires: ${r.item} (Need: ${r.quantityNeeded})`,
        value: `${r.quantityNeeded} units`
      })),
    ...(disasterMode ? [
      {
        id: 'hot-sos-1',
        name: 'Sector 4 Flash Flooding',
        type: 'disaster' as const,
        coordinates: { x: 50, y: 70 },
        details: 'High intensity rainfall, 1200+ evacuees require drinking water & trauma kits.',
        severity: 'high' as const,
        value: 'CRITICAL'
      },
      {
        id: 'hot-sos-2',
        name: 'Eastside Shelter Crisis',
        type: 'disaster' as const,
        coordinates: { x: 75, y: 50 },
        details: 'Structural power grid failure. Active heating/cooling outage.',
        severity: 'medium' as const,
        value: 'SEVERE'
      }
    ] : [])
  ];

  return (
    <AppContext.Provider value={{
      view, setView,
      activeTab, setActiveTab,
      disasterMode, setDisasterMode,
      theme, setTheme,
      donations, addDonation, updateDonationStatus,
      requests, addRequest, updateRequestStatus,
      tasks, acceptTask, updateTaskStatus,
      inventory, updateInventoryQuantity,
      toasts, showToast, removeToast,
      volunteerPoints, addPoints, completedTasksCount,
      activeHotspots
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
