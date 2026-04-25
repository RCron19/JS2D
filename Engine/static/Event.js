class Event { // Events which hold a list of listeners, alerting them when the event triggers
    listeners

    constructor(name = "event", listener) {
        this.name = name
        this.listeners = []
        this.listeners.push(listener)
    }
}

window.Event = Event