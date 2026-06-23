
export interface RSVPEvent {
    id: string;
    templateId: string;
    title: string;
    coupleNames: string;
    date: string;
    time: string;
    location: string;
    venue: string;
    dressCode: string;
    description: string;
    responses: RSVPResponse[];
}

export interface RSVPResponse {
    id: string;
    name: string;
    email: string;
    attendance: 'attending' | 'declined';
    guests: number;
    dietary: string;
    message: string;
    timestamp: string;
}

const EVENTS_KEY = 'rsvp_events';

export const saveEvent = (event: RSVPEvent) => {
    if (typeof window === 'undefined') return;
    const events = getEvents();
    events[event.id] = event;
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
};

export const getEvents = (): Record<string, RSVPEvent> => {
    if (typeof window === 'undefined') return {};
    const stored = localStorage.getItem(EVENTS_KEY);
    return stored ? JSON.parse(stored) : {};
};

export const getEvent = (id: string): RSVPEvent | null => {
    return getEvents()[id] || null;
};

export const addResponse = (eventId: string, response: RSVPResponse) => {
    const event = getEvent(eventId);
    if (event) {
        event.responses = [...(event.responses || []), response];
        saveEvent(event);
    }
};
