// A real-world application would use a proper database.
// For this industrial project simulation, we'll use a relational model within localStorage
// to ensure data integrity and demonstrate professional architecture.

// --- INTERFACES ---
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'pharmacist' | 'customer' | 'admin';
  createdAt: string;
}

export interface Patient {
  id: string;
  userId?: string; // Link to the User account if the patient is also a user
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  contact: string;
  address: string;
  createdAt: string;
}

export interface Prescription {
  id: string;
  patientId: string; // Link to a Patient
  drugName: string;
  dosage: string;
  notes: string;
  status: 'pending' | 'filled' | 'ready' | 'cancelled';
  createdAt: string;
  pharmacistId: string; // Track which pharmacist filled it
  refillsRemaining: number;
  lastFilled?: string;
}

export interface Order {
  id: string;
  patientId: string; // Link to a Patient
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string; // Who should receive this notification
  title: string;
  message: string;
  type: 'prescription_request' | 'prescription_ready' | 'prescription_filled' | 'order_complete' | 'system';
  read: boolean;
  relatedId?: string; // ID of related prescription/order
  createdAt: string;
}

export interface PrescriptionRequest {
  id: string;
  patientId: string;
  customerId: string; // Link to customer user
  pharmacistId?: string; // Assigned pharmacist
  doctorName: string;
  doctorPhone: string;
  medication: string;
  condition: string;
  urgency: 'low' | 'medium' | 'high';
  status: 'pending' | 'approved' | 'rejected' | 'filled';
  notes?: string;
  createdAt: string;
  processedAt?: string;
}

// --- LOCAL STORAGE KEYS ---
const USERS_KEY = 'pharmaco_users';
const PATIENTS_KEY = 'pharmaco_patients';
const PRESCRIPTIONS_KEY = 'pharmaco_prescriptions';
const ORDERS_KEY = 'pharmaco_orders';
const NOTIFICATIONS_KEY = 'pharmaco_notifications';
const PRESCRIPTION_REQUESTS_KEY = 'pharmaco_prescription_requests';

// --- CORE DATA FUNCTIONS ---
const loadFromStorage = <T>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

// --- USER MANAGEMENT ---
export const getUsers = (): User[] => loadFromStorage<User>(USERS_KEY);
export const findUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
};

// --- PATIENT MANAGEMENT ---
export const getPatients = (): Patient[] => loadFromStorage<Patient>(PATIENTS_KEY);
export const addPatient = (patientData: Omit<Patient, 'id' | 'createdAt'>): Patient => {
  const patients = getPatients();
  const newPatient: Patient = {
    ...patientData,
    id: `PAT_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  patients.push(newPatient);
  saveToStorage(PATIENTS_KEY, patients);
  return newPatient;
};
export const getPatientByUserId = (userId: string): Patient | undefined => {
    return getPatients().find(p => p.userId === userId);
}


// --- PRESCRIPTION MANAGEMENT ---
export const getPrescriptions = (): Prescription[] => loadFromStorage<Prescription>(PRESCRIPTIONS_KEY);
export const addPrescription = (data: Omit<Prescription, 'id' | 'createdAt' | 'status'>): Prescription => {
  const prescriptions = getPrescriptions();
  const newPrescription: Prescription = {
    ...data,
    id: `RX_${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  prescriptions.push(newPrescription);
  saveToStorage(PRESCRIPTIONS_KEY, prescriptions);
  return newPrescription;
};

// --- ORDER MANAGEMENT ---
export const getOrders = (): Order[] => loadFromStorage<Order>(ORDERS_KEY);

// --- NOTIFICATION SYSTEM ---
export const getNotifications = (): Notification[] => loadFromStorage<Notification>(NOTIFICATIONS_KEY);

export const addNotification = (data: Omit<Notification, 'id' | 'createdAt'>): Notification => {
  const notifications = getNotifications();
  const newNotification: Notification = {
    ...data,
    id: `NOTIF_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  notifications.push(newNotification);
  saveToStorage(NOTIFICATIONS_KEY, notifications);
  return newNotification;
};

export const getUserNotifications = (userId: string): Notification[] => {
  return getNotifications().filter(n => n.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const markNotificationRead = (notificationId: string): boolean => {
  const notifications = getNotifications();
  const notificationIndex = notifications.findIndex(n => n.id === notificationId);
  
  if (notificationIndex === -1) return false;
  
  notifications[notificationIndex].read = true;
  saveToStorage(NOTIFICATIONS_KEY, notifications);
  return true;
};

// --- PRESCRIPTION REQUESTS ---
export const getPrescriptionRequests = (): PrescriptionRequest[] => loadFromStorage<PrescriptionRequest>(PRESCRIPTION_REQUESTS_KEY);

export const addPrescriptionRequest = (data: Omit<PrescriptionRequest, 'id' | 'createdAt' | 'status'>): PrescriptionRequest => {
  const requests = getPrescriptionRequests();
  const newRequest: PrescriptionRequest = {
    ...data,
    id: `REQ_${Date.now()}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  requests.push(newRequest);
  saveToStorage(PRESCRIPTION_REQUESTS_KEY, requests);
  
  // Notify all pharmacists about new request
  const pharmacists = getUsers().filter(u => u.role === 'pharmacist');
  pharmacists.forEach(pharmacist => {
    addNotification({
      userId: pharmacist.id,
      title: 'New Prescription Request',
      message: `${data.medication} requested by patient for ${data.condition}`,
      type: 'prescription_request',
      read: false,
      relatedId: newRequest.id
    });
  });
  
  return newRequest;
};

export const updatePrescriptionRequestStatus = (requestId: string, status: PrescriptionRequest['status'], pharmacistId?: string, notes?: string): boolean => {
  const requests = getPrescriptionRequests();
  const requestIndex = requests.findIndex(r => r.id === requestId);
  
  if (requestIndex === -1) return false;
  
  requests[requestIndex].status = status;
  requests[requestIndex].processedAt = new Date().toISOString();
  if (pharmacistId) requests[requestIndex].pharmacistId = pharmacistId;
  if (notes) requests[requestIndex].notes = notes;
  
  saveToStorage(PRESCRIPTION_REQUESTS_KEY, requests);
  
  // Notify customer about status change
  const request = requests[requestIndex];
  const statusMessages = {
    approved: 'Your prescription request has been approved and is being prepared.',
    rejected: 'Your prescription request has been rejected. Please contact the pharmacy.',
    filled: 'Your prescription is ready for pickup!'
  };
  
  if (status !== 'pending') {
    addNotification({
      userId: request.customerId,
      title: `Prescription ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: statusMessages[status] || `Your prescription request status: ${status}`,
      type: status === 'filled' ? 'prescription_ready' : 'system',
      read: false,
      relatedId: requestId
    });
  }
  
  return true;
};

export const getPharmacistRequests = (pharmacistId?: string): PrescriptionRequest[] => {
  const requests = getPrescriptionRequests();
  if (pharmacistId) {
    return requests.filter(r => r.pharmacistId === pharmacistId);
  }
  return requests; // Return all requests if no specific pharmacist
};

export const getCustomerRequests = (customerId: string): PrescriptionRequest[] => {
  return getPrescriptionRequests().filter(r => r.customerId === customerId);
};

// --- ADMIN FUNCTIONS ---
export const getAllUsers = (): User[] => {
  return getUsers();
};

export const getAllPatients = (): Patient[] => {
  return getPatients();
};

export const getAllPrescriptions = (): Prescription[] => {
  return getPrescriptions();
};

export const getAllOrders = (): Order[] => {
  return getOrders();
};

export const addOrder = (data: Omit<Order, 'id' | 'createdAt'>): Order => {
  const orders = getOrders();
  const newOrder: Order = {
    ...data,
    id: `ORDER_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  orders.push(newOrder);
  saveToStorage(ORDERS_KEY, orders);
  return newOrder;
};

export const getAdminStats = () => {
  const users = getUsers();
  const patients = getPatients();
  const prescriptions = getPrescriptions();
  const orders = getOrders();

  const totalUsers = users.length;
  const totalPharmacists = users.filter(u => u.role === 'pharmacist').length;
  const totalCustomers = users.filter(u => u.role === 'customer').length;
  const totalPatients = patients.length;
  const totalPrescriptions = prescriptions.length;
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const prescriptionsByStatus = {
    pending: prescriptions.filter(p => p.status === 'pending').length,
    filled: prescriptions.filter(p => p.status === 'filled').length,
    ready: prescriptions.filter(p => p.status === 'ready').length,
    cancelled: prescriptions.filter(p => p.status === 'cancelled').length,
  };

  // Calculate recent activity (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentPrescriptions = prescriptions.filter(p => new Date(p.createdAt) > thirtyDaysAgo).length;
  const recentOrders = orders.filter(o => new Date(o.createdAt) > thirtyDaysAgo).length;
  const recentRevenue = orders
    .filter(o => new Date(o.createdAt) > thirtyDaysAgo)
    .reduce((sum, order) => sum + order.total, 0);

  return {
    totalUsers,
    totalPharmacists,
    totalCustomers,
    totalPatients,
    totalPrescriptions,
    totalOrders,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    prescriptionsByStatus,
    recentActivity: {
      prescriptions: recentPrescriptions,
      orders: recentOrders,
      revenue: Math.round(recentRevenue * 100) / 100,
    }
  };
};

export const updateUserRole = (userId: string, newRole: 'pharmacist' | 'customer' | 'admin'): boolean => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return false;
  
  users[userIndex].role = newRole;
  saveToStorage(USERS_KEY, users);
  return true;
};

export const deleteUser = (userId: string): boolean => {
  const users = getUsers();
  const filteredUsers = users.filter(u => u.id !== userId);
  
  if (filteredUsers.length === users.length) return false; // User not found
  
  saveToStorage(USERS_KEY, filteredUsers);
  return true;
};

export const createUser = (email: string, name: string, role: 'pharmacist' | 'customer' | 'admin' = 'customer'): User => {
  const users = getUsers();
  
  // Check if user already exists
  if (findUserByEmail(email)) {
    throw new Error('User with this email already exists');
  }
  
  const newUser: User = {
    id: `USER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    email: email.toLowerCase(),
    name,
    role,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveToStorage(USERS_KEY, users);
  
  // If creating a customer, also create a corresponding patient record
  if (role === 'customer') {
    const [firstName, ...lastNameParts] = name.split(' ');
    const lastName = lastNameParts.join(' ') || 'User';
    
    const newPatient: Patient = {
      id: `PAT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: newUser.id,
      firstName,
      lastName,
      dateOfBirth: '1990-01-01', // Default, user can update later
      contact: '',
      address: '',
      medicalHistory: '',
      allergies: '',
      emergencyContact: ''
    };
    
    const patients = getPatients();
    patients.push(newPatient);
    saveToStorage(PATIENTS_KEY, patients);
  }
  
  return newUser;
};

export const updatePrescriptionStatus = (prescriptionId: string, status: Prescription['status']): boolean => {
  const prescriptions = getPrescriptions();
  const prescriptionIndex = prescriptions.findIndex(p => p.id === prescriptionId);
  
  if (prescriptionIndex === -1) return false;
  
  prescriptions[prescriptionIndex].status = status;
  if (status === 'filled') {
    prescriptions[prescriptionIndex].lastFilled = new Date().toISOString();
    prescriptions[prescriptionIndex].refillsRemaining = Math.max(0, prescriptions[prescriptionIndex].refillsRemaining - 1);
  }
  
  saveToStorage(PRESCRIPTIONS_KEY, prescriptions);
  return true;
};

// --- INITIAL STATE ---
const initializeCleanState = () => {
  // Clear any old, badly structured data
  // localStorage.clear(); // Use this for a hard reset during development if needed

  const users = getUsers();

  if (users.length === 0) {
    // Create the three essential user accounts for system operation
    const initialUsers: User[] = [
      { id: 'USER_PHARM_1', email: 'pharmacist@test.com', name: 'Pharmacist User', role: 'pharmacist', createdAt: new Date().toISOString() },
      { id: 'USER_CUST_1', email: 'customer@test.com', name: 'Customer User', role: 'customer', createdAt: new Date().toISOString() },
      { id: 'USER_ADMIN_1', email: 'admin@test.com', name: 'Admin User', role: 'admin', createdAt: new Date().toISOString() },
    ];
    saveToStorage(USERS_KEY, initialUsers);

    // Create a corresponding Patient record for the customer user
    const customerUser = initialUsers.find(u => u.role === 'customer')!;
    const initialPatients: Patient[] = [
      {
        id: 'PAT_1',
        userId: customerUser.id,
        firstName: 'Customer',
        lastName: 'User',
        dateOfBirth: '1990-01-01',
        contact: '(555) 000-0000',
        address: '123 Main St, City, State 00000',
        createdAt: new Date().toISOString()
      }
    ];
    saveToStorage(PATIENTS_KEY, initialPatients);
  }
};

// Function to reset all data (useful for development)
export const resetAllData = () => {
  localStorage.clear();
  initializeCleanState();
};

// Force cache clear and reinitialize with new data
const CURRENT_VERSION = '3.0';
const VERSION_KEY = 'pharmaco_version';

const checkAndUpdateVersion = () => {
  const currentVersion = localStorage.getItem(VERSION_KEY);
  if (currentVersion !== CURRENT_VERSION) {
    console.log('Updating data version, clearing old data...');
    localStorage.clear();
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
    initializeCleanState();
  }
};

// Run version check and initialization
checkAndUpdateVersion();
