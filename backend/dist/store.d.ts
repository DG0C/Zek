import type { AdminAccount, Agent, AuthRole, BootstrapPayload, BuyerRenterPreferences, InquiryMessage, InquirySender, NewAgentPayload, OfficeContact, Property, RentalApplication, TourBooking, UserAccount } from "./types.js";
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
    getAgents(): Agent[];
    authenticateAgent(agentIdInput: string, pin: string): {
        agent?: Agent;
        error?: string;
    };
    registerAgent(agentData: NewAgentPayload): Agent;
    authenticateAdmin(adminIdInput: string, passcodeInput: string): {
        admin?: AdminAccount;
        error?: string;
    };
    upsertUser(userData: {
        name?: string;
        email: string;
        role?: "Buyer" | "Renter" | "Both";
    }): UserAccount;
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
