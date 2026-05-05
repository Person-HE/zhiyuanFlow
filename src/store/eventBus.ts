type DataEventType = 
  | 'user:updated'
  | 'user:logged-in'
  | 'user:logged-out'
  | 'circle:created'
  | 'circle:updated'
  | 'circle:joined'
  | 'circle:left'
  | 'post:created'
  | 'post:updated'
  | 'post:deleted'
  | 'post:interacted'
  | 'post:commented'
  | 'message:received'
  | 'message:read'
  | 'notification:received'
  | 'notification:read';

interface DataEvent {
  type: DataEventType;
  payload: any;
  timestamp: number;
  source: string;
}

interface EventBus {
  subscribe<T>(event: string, callback: (data: T) => void): () => void;
  emit<T>(event: string, data: T): void;
  unsubscribe(event: string, callback: Function): void;
  once<T>(event: string, callback: (data: T) => void): void;
}

class EventBusImpl implements EventBus {
  private listeners: Map<string, Set<Function>> = new Map();
  private eventHistory: DataEvent[] = [];
  private maxHistorySize: number = 100;

  subscribe<T>(event: string, callback: (data: T) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    return () => {
      this.unsubscribe(event, callback);
    };
  }

  emit<T>(event: string, data: T): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event handler for "${event}":`, error);
        }
      });
    }

    this.recordEvent(event, data);
  }

  unsubscribe(event: string, callback: Function): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback);
      if (callbacks.size === 0) {
        this.listeners.delete(event);
      }
    }
  }

  once<T>(event: string, callback: (data: T) => void): void {
    const onceCallback = (data: T) => {
      this.unsubscribe(event, onceCallback);
      callback(data);
    };
    this.subscribe(event, onceCallback);
  }

  private recordEvent(event: string, payload: any): void {
    const dataEvent: DataEvent = {
      type: event as DataEventType,
      payload,
      timestamp: Date.now(),
      source: 'event-bus'
    };
    this.eventHistory.push(dataEvent);
    
    if (this.eventHistory.length > this.maxHistorySize) {
      this.eventHistory.shift();
    }
  }

  getEventHistory(): DataEvent[] {
    return [...this.eventHistory];
  }

  clearEventHistory(): void {
    this.eventHistory = [];
  }
}

const namespaces: Map<string, EventBus> = new Map();
const globalEventBus = new EventBusImpl();

function createNamespace(name: string): EventBus {
  if (namespaces.has(name)) {
    return namespaces.get(name)!;
  }
  const bus = new EventBusImpl();
  namespaces.set(name, bus);
  return bus;
}

function getNamespace(name: string): EventBus | undefined {
  return namespaces.get(name);
}

export type { DataEventType, DataEvent, EventBus };
export { globalEventBus, createNamespace, getNamespace };
