/** Event bus for Phaser game communication */

type EventCallback = (data?: unknown) => void;

class EventBus {
  private events: Map<string, Set<EventCallback>> = new Map();

  emit(event: string, data?: unknown): void {
    const callbacks = this.events.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  on(event: string, callback: EventCallback): void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event)!.add(callback);
  }

  off(event: string, callback: EventCallback): void {
    const callbacks = this.events.get(event);
    if (callbacks) {
      callbacks.delete(callback);
    }
  }

  clear(): void {
    this.events.clear();
  }
}

export default new EventBus();
