import type { AdminAccount, AuthRole, BootstrapPayload, BuyerRenterPreferences, InquiryMessage, InquirySender, NewAgentPayload, OfficeContact, Property, PublicAgent, RentalApplication, TourBooking, UserAccount } from "./types.js";
interface AgentAuthResult {
    agent?: PublicAgent;
    error?: string;
}
interface AdminAuthResult {
    admin?: AdminAccount;
    error?: string;
}
interface UserAuthResult {
    user?: UserAccount;
    error?: string;
    status?: number;
}
interface StorageInfo {
    storageMode: string;
    storagePath: string;
}
export declare class BackendStore {
    private db;
    private storagePath;
    private readonly mode;
    constructor();
    private resolveWritablePath;
    private sanitizeDatabase;
    private loadDatabase;
    private persist;
    getStorageInfo(): StorageInfo;
    getBootstrap(): BootstrapPayload;
    getOfficeContact(): OfficeContact;
    getProperties(): Property[];
    getPropertyById(id: number): Property | undefined;
    createProperty(newPropData: Omit<Property, "id"> & {
        id?: number;
    }, callerRole: AuthRole): Property;
    updateProperty(id: number, data: Partial<Property>, callerRole: AuthRole): Property | null;
    deleteProperty(id: number): boolean;
    assignAgentToProperty(propertyId: number, agentId: number | null): Property | null;
    getAgents(): PublicAgent[];
    authenticateAgent(agentIdInput: string, pin: string): AgentAuthResult;
    registerAgent(agentData: NewAgentPayload): PublicAgent;
    authenticateAdmin(adminIdInput: string, passcodeInput: string): AdminAuthResult;
    registerUser(userData: {
        name: string;
        email: string;
        password: string;
        role?: "Buyer" | "Renter" | "Both";
    }): UserAuthResult;
    authenticateUser(credentials: {
        email: string;
        password: string;
    }): UserAuthResult;
    getInquiries(): InquiryMessage[];
    createInquiry(msgData: Omit<InquiryMessage, "id" | "createdAt" | "status" | "replies"> & {
        status?: InquiryMessage["status"];
    }): InquiryMessage;
    updateInquiryStatus(id: string, status: InquiryMessage["status"]): InquiryMessage | null;
    replyToInquiry(id: string, text: string, sender?: InquirySender): InquiryMessage | null;
    deleteInquiry(id: string): boolean;
    getTours(): TourBooking[];
    bookTour(tourData: Omit<TourBooking, "id" | "status">): TourBooking;
    cancelTour(id: string): TourBooking | null;
    getApplications(): RentalApplication[];
    submitApplication(appData: Omit<RentalApplication, "id" | "status" | "currentStep">): RentalApplication;
    getPreferences(): BuyerRenterPreferences;
    updatePreferences(patch: Partial<BuyerRenterPreferences>): BuyerRenterPreferences;
    getSavedPropertyIds(): number[];
    toggleSavedProperty(propertyId: number): number[];
    resetToDefaults(): BootstrapPayload;
}
export declare const backendStore: BackendStore;
export {};
