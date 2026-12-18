const INITIAL_DATABASE = {
    officeContact: {
        company: "ZEK Real Estate & Housing",
        tagline: "Free, transparent housing access across Akure and Ondo State.",
        address: "Suite 4B, Heritage Plaza, Beside State High Court, Alagbaka GRA",
        city: "Akure",
        state: "Ondo State",
        country: "Nigeria",
        primaryPhone: "+234 800 935 0000",
        secondaryPhone: "+234 800 935 0001",
        email: "contact@zek.ng",
        supportEmail: "support@zek.ng",
        workingHoursWeekday: "Monday – Friday: 8:00 AM – 6:00 PM",
        workingHoursWeekend: "Saturday: 9:00 AM – 4:00 PM (Sundays on appointment)",
    },
    agents: [],
    properties: [],
    inquiries: [],
    tours: [],
    applications: [],
    preferences: {
        role: "Both",
        budgetMax: "",
        preferredLocations: [],
        preferredBedrooms: 0,
        moveInTimeline: "",
        petsAllowed: false,
        parkingNeeded: false,
    },
    savedPropertyIds: [],
    users: [],
};
export function createInitialDatabase() {
    return structuredClone(INITIAL_DATABASE);
}
