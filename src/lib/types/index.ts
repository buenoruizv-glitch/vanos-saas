// ============================================================
// VanOS 2.0 — Core Type Definitions
// ============================================================

// ─── Roles & Auth ────────────────────────────────────────────

export type UserRole = 'super_admin' | 'admin' | 'worker' | 'client';
export type WorkerType = 'logistics' | 'maintenance' | 'cleaning';
export type AdminPermission = 'finance' | 'config' | 'fleet' | 'analytics' | 'revenue' | 'legal' | 'owners';
export type WorkerPermission = 'checkinout' | 'cleaning' | 'inventory' | 'support' | 'incidents' | 'iot_basic';

export interface UserProfile {
  id: string;
  firebaseUid: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  tenantId: string;
  avatar?: string;
  isActive: boolean;
  language: 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt';
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  // Admin-specific
  permissions?: AdminPermission[];
  locations?: string[];
  // Worker-specific
  workerType?: WorkerType;
  workerPermissions?: WorkerPermission[];
  locationId?: string;
  // Client-specific
  client?: ClientProfile;
}

export interface ClientProfile {
  dni: string;
  dniType: 'DNI' | 'NIE' | 'PASSPORT';
  dniPhotos?: { front: string; back: string };
  driverLicense: {
    number: string;
    category: string;
    expiresAt: Date;
    photos?: { front: string; back: string };
  };
  paymentMethods?: string[];
  totalSpent: number;
  bookingCount: number;
  score: 'vip' | 'standard' | 'flagged';
  drivingScore: number;
  notes?: string;
}

// ─── Tenant ──────────────────────────────────────────────────

export type TenantPlan = 'starter' | 'pro' | 'business' | 'enterprise';
export type TenantStatus = 'active' | 'suspended' | 'trial';

export interface Tenant {
  id: string;
  name: string;
  legalName: string;
  taxId: string;
  plan: TenantPlan;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  status: TenantStatus;
  trialEndsAt?: Date;
  branding: {
    logo?: string;
    primaryColor: string;
    portalDomain?: string;
  };
  features: {
    iotEnabled: boolean;
    revenueManagement: boolean;
    externalOwners: boolean;
    marketplace: boolean;
    legalTech: boolean;
  };
  maxVehicles: number;
  currentVehicleCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Location (Sede) ─────────────────────────────────────────

export interface Location {
  id: string;
  tenantId: string;
  name: string;
  address: string;
  coordinates: { lat: number; lng: number };
  timezone: string;
  phone: string;
  email: string;
  operatingHours: Record<string, { open: string; close: string }>;
  pickupInstructions?: string;
  isActive: boolean;
  vehicleCount: number;
}

// ─── Vehicle ──────────────────────────────────────────────────

export type VehicleStatus = 'available' | 'rented' | 'maintenance' | 'transit' | 'cleaning';
export type FuelType = 'diesel' | 'gasoline' | 'hybrid' | 'electric';

export interface Vehicle {
  id: string;
  tenantId: string;
  plate: string;
  vin: string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  seats: number;
  berths: number;
  dimensions: {
    length_cm: number;
    width_cm: number;
    height_cm: number;
    weight_kg: number;
    maxWeight_kg: number;
  };
  fuelType: FuelType;
  adblue: boolean;
  tanks: {
    fuel_liters: number;
    water_liters: number;
    greyWater_liters: number;
    blackWater_liters: number;
    gas_type: string;
    gas_count: number;
  };
  power: {
    solarPanel_watts: number;
    batteryCapacity_ah: number;
    inverter_watts: number;
  };
  equipment: string[];
  photos: string[];
  documents: {
    registrationDoc?: string;
    insurance?: { url: string; expiresAt: Date; policyNumber: string };
    itv?: { url: string; expiresAt: Date };
    technicalSheet?: string;
  };
  status: VehicleStatus;
  locationId: string;
  baseLocationId: string;
  currentBookingId?: string;
  purchasePrice?: number;
  purchaseDate?: Date;
  depreciationRate?: number;
  km: number;
  kmAtLastService: number;
  nextServiceKm: number;
  iot?: VehicleIoT;
  pricing: VehiclePricing;
  externalOwner?: {
    ownerId: string;
    revenueSharePct: number;
    managementFeePct: number;
    contractId: string;
  };
  geofences: Geofence[];
  totalRevenue: number;
  totalBookings: number;
  avgOccupancyRate: number;
  carbonPerKm_g: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleIoT {
  trackerId?: string;
  obdiiAdapterId?: string;
  mqttTopic?: string;
  lastPosition?: { lat: number; lng: number; ts: Date };
  lastSpeed?: number;
  engineStatus?: 'on' | 'off';
  mainBattery_v?: number;
  auxBattery_v?: number;
  fuelLevel_pct?: number;
  waterLevel_pct?: number;
  greyWaterLevel_pct?: number;
  tirePressure?: { fl: number; fr: number; rl: number; rr: number };
  engineTemp_c?: number;
  coolantTemp_c?: number;
  dtcCodes?: string[];
  isImmobilized?: boolean;
}

export interface VehiclePricing {
  basePrice_day: number;
  seasonPrices: {
    low: number;
    mid: number;
    high: number;
    peak: number;
  };
  minDays: number;
  maxDays: number;
  kmIncluded_day: number;
  extraKm_price: number;
  deposit: number;
  cleaningFee: number;
}

export interface Geofence {
  id: string;
  name: string;
  type: 'allowed' | 'restricted';
  polygon: { lat: number; lng: number }[];
  alertEnabled: boolean;
}

// ─── Booking ──────────────────────────────────────────────────

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'disputed';
export type DepositStatus = 'held' | 'released' | 'partial_deduction' | 'full_deduction';

export interface Booking {
  id: string;
  tenantId: string;
  bookingNumber: string;
  clientId: string;
  vehicleId: string;
  locationIdPickup: string;
  locationIdDropoff: string;
  startDate: Date;
  endDate: Date;
  actualStartDate?: Date;
  actualEndDate?: Date;
  status: BookingStatus;
  pricing: BookingPricing;
  payments?: BookingPayments;
  contract?: BookingContract;
  marketplaceOrders?: MarketplaceOrder[];
  drivingMetrics?: DrivingMetrics;
  carbon?: CarbonReport;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingPricing {
  baseCost: number;
  dynamicAdjustment: number;
  dynamicReason?: string;
  extras: { name: string; price: number; quantity: number }[];
  deposit: number;
  depositStatus: DepositStatus;
  depositDeductionAmount?: number;
  depositDeductionReason?: string;
  cleaningFee: number;
  insurancePremium: number;
  kmExtra?: { km: number; cost: number };
  totalPrice: number;
  currency: 'EUR' | 'GBP' | 'USD';
}

export interface BookingPayments {
  stripePaymentIntentId?: string;
  stripeChargeId?: string;
  status: 'pending' | 'paid' | 'refunded' | 'disputed';
  paidAt?: Date;
  invoiceUrl?: string;
  invoiceNumber?: string;
}

export interface BookingContract {
  contractId: string;
  templateVersion: string;
  status: 'draft' | 'sent' | 'signed' | 'expired';
  signedAt?: Date;
  signatureMethod: 'vanos_esign' | 'in_app';
  signedDocumentUrl?: string;
  signerIp?: string;
  signerUserAgent?: string;
}

// ─── Check-in/out ─────────────────────────────────────────────

export type CheckType = 'checkin' | 'checkout';

export interface CheckInOut {
  id: string;
  bookingId: string;
  type: CheckType;
  performedBy: string;
  performedAt: Date;
  vehicleKm: number;
  fuelLevel_pct: number;
  waterLevel_pct: number;
  gasLevel: 'full' | 'half' | 'empty';
  cleanliness: 'clean' | 'acceptable' | 'dirty';
  photos: {
    front: string[];
    back: string[];
    left: string[];
    right: string[];
    interior: string[];
    dashboard: string[];
    roof: string[];
    damages: { url: string; description: string; location: string }[];
  };
  existingDamages: { description: string; photoUrl: string; acknowledged: boolean }[];
  newDamages: { description: string; photoUrl: string; estimatedCost: number }[];
  inventoryChecklist: { item: string; expected: number; actual: number; condition: string }[];
  clientSignature?: string;
  workerSignature?: string;
  clientSignedAt?: Date;
  gpsCoordinates?: { lat: number; lng: number };
  notes?: string;
}

// ─── Driving & Carbon ─────────────────────────────────────────

export interface DrivingMetrics {
  totalKm: number;
  avgSpeed: number;
  maxSpeed: number;
  hardBrakes: number;
  hardAccelerations: number;
  idleTime_min: number;
  nightDriving_min: number;
  safetyScore: number;
}

export interface CarbonReport {
  totalKm: number;
  totalCO2_kg: number;
  avgCO2perKm_g: number;
  equivalentTrees: number;
}

// ─── Marketplace ──────────────────────────────────────────────

export interface MarketplaceItem {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  category: 'firewood' | 'wifi' | 'guided_tour' | 'equipment' | 'experience' | 'baby' | 'ev_charger';
  price: number;
  currency: 'EUR';
  imageUrl: string;
  availability: 'always' | 'seasonal' | 'location_based';
  locationIds: string[];
  requiresDelivery: boolean;
  deliveryInfo?: string;
  stock?: number;
  isActive: boolean;
  createdAt: Date;
}

export interface MarketplaceOrder {
  orderId: string;
  items: { itemId: string; name: string; price: number; qty: number }[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'delivered';
  orderedAt: Date;
}

// ─── Maintenance ──────────────────────────────────────────────

export type MaintenanceType = 'scheduled' | 'corrective' | 'itv' | 'tire_change' | 'brake_service';
export type MaintenancePriority = 'low' | 'medium' | 'high' | 'critical';

export interface MaintenanceRecord {
  id: string;
  tenantId: string;
  vehicleId: string;
  type: MaintenanceType;
  description: string;
  reportedBy: string;
  assignedTo?: string;
  workshop?: { name: string; phone: string; address: string };
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: MaintenancePriority;
  estimatedCost: number;
  actualCost?: number;
  parts: { name: string; cost: number }[];
  laborHours?: number;
  kmAtService: number;
  photos: string[];
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Cleaning Tasks ───────────────────────────────────────────

export interface CleaningTask {
  id: string;
  tenantId: string;
  vehicleId: string;
  bookingId: string;
  nextBookingId?: string;
  locationId: string;
  assignedTo: string;
  status: 'pending' | 'in_progress' | 'completed' | 'verified';
  priority: 'standard' | 'deep_clean' | 'urgent';
  checklist: { task: string; completed: boolean; completedAt?: Date }[];
  estimatedDuration_min: number;
  actualDuration_min?: number;
  photosBefore: string[];
  photosAfter: string[];
  suppliesUsed: { itemId: string; quantity: number }[];
  startedAt?: Date;
  completedAt?: Date;
  verifiedBy?: string;
  verifiedAt?: Date;
  createdAt: Date;
}

// ─── Inventory ────────────────────────────────────────────────

export interface InventoryItem {
  id: string;
  tenantId: string;
  name: string;
  category: 'gas' | 'cleaning' | 'amenities' | 'safety' | 'kitchen' | 'bedding';
  locationId: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitCost: number;
  supplier?: string;
  lastRestocked?: Date;
  updatedAt: Date;
}

// ─── Traffic Fines (LegalTech) ────────────────────────────────

export interface TrafficFine {
  id: string;
  tenantId: string;
  bookingId: string;
  vehicleId: string;
  clientId: string;
  fineReference: string;
  authority: string;
  date: Date;
  amount: number;
  reason: string;
  identificationStatus: 'pending' | 'identified' | 'contested';
  identificationMethod?: 'automatic' | 'manual';
  driverIdentifiedAt?: Date;
  proofDocumentUrl?: string;
  originalDocumentUrl?: string;
  clientNotifiedAt?: Date;
  clientAcknowledged: boolean;
  createdAt: Date;
}

// ─── Contract Templates ──────────────────────────────────────

export interface ContractTemplate {
  id: string;
  tenantId: string;
  name: string;
  language: string;
  version: string;
  content: string;
  clauses: { id: string; title: string; content: string; isMandatory: boolean }[];
  isDefault: boolean;
  updatedAt: Date;
}

// ─── External Owner ───────────────────────────────────────────

export interface ExternalOwner {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  phone: string;
  companyName?: string;
  taxId: string;
  bankAccount?: { iban: string; bic: string };
  stripeConnectAccountId?: string;
  contractUrl?: string;
  vehicleIds: string[];
  revenueSharePct: number;
  managementFeePct: number;
  totalEarnings: number;
  pendingPayout: number;
  status: 'active' | 'suspended' | 'ended';
  createdAt: Date;
}

// ─── Guides ───────────────────────────────────────────────────

export interface Guide {
  id: string;
  tenantId: string;
  vehicleModel: string;
  category: 'water' | 'gas' | 'electricity' | 'driving' | 'general' | 'emergency';
  title: string;
  slug: string;
  content: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  steps: { order: number; title: string; description: string; imageUrl?: string }[];
  language: string;
  viewCount: number;
  helpfulCount: number;
  isPublished: boolean;
  updatedAt: Date;
}

// ─── Dynamic Pricing Rules ───────────────────────────────────

export interface DynamicPricingRule {
  id: string;
  tenantId: string;
  name: string;
  vehicleIds: string[];
  type: 'demand' | 'weather' | 'event' | 'competition' | 'last_minute' | 'early_bird';
  condition: {
    metric: string;
    operator: 'gt' | 'lt' | 'eq' | 'between';
    value: number | [number, number];
  };
  adjustment: {
    type: 'percentage' | 'fixed';
    value: number;
    minPrice?: number;
    maxPrice?: number;
  };
  priority: number;
  isActive: boolean;
  createdAt: Date;
}

// ─── IoT Telemetry Event ──────────────────────────────────────

export interface TelemetryEvent {
  vehicleId: string;
  tenantId: string;
  lat: number;
  lng: number;
  speed: number;
  heading: number;
  engineOn: boolean;
  mainBattery_v: number;
  auxBattery_v: number;
  fuelLevel_pct: number;
  waterLevel_pct: number;
  greyWater_pct: number;
  engineTemp_c: number;
  tirePressure: { fl: number; fr: number; rl: number; rr: number };
  rpm: number;
  ts: number;
}

// ─── Analytics ────────────────────────────────────────────────

export interface FinancialMetrics {
  totalRevenue: number;
  totalCosts: number;
  netProfit: number;
  mrr: number;
  avgRevenuePerVehicle: number;
  avgBookingValue: number;
  occupancyRate: number;
  roiByVehicle: Record<string, number>;
}

export interface OperationalMetrics {
  totalBookings: number;
  activeBookings: number;
  avgTurnaroundTime_hours: number;
  avgCleaningTime_min: number;
  fleetAvailability_pct: number;
  maintenanceCostPerKm: number;
}

// ─── Alert ────────────────────────────────────────────────────

export type AlertSeverity = 'info' | 'warning' | 'critical';
export type AlertType = 'geofence' | 'speed' | 'battery' | 'engine' | 'dtc' | 'tire' | 'maintenance' | 'booking';

export interface Alert {
  id: string;
  tenantId: string;
  vehicleId?: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  data?: Record<string, unknown>;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: Date;
  createdAt: Date;
}
