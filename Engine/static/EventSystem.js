class EventSystem { // Handles event calls between game objects, for things like a generic interact button
    static events = []
    /**
     * Register a new listener to an event, if no event is found, a new one is created
     * @param {*} event The Event to register to
     * @param {*} listener The Listener to be registered
     */
    static registerListener(event, listener) { // Finds event in the list and pushes the listener to it, creates a new instance of the event if none found        
        if (EventSystem.events.find(e => e.name == event)) {
            EventSystem.events.find(e => e.name == event).listeners.push(listener)
        } else {
            EventSystem.events.push(new Event(event, listener))
        }
    }
    /**
     * Calls handleEvent(event) on all listeners of the given Event
     * @param {*} event The Event to fire
     */
    static fireEvent(event) { // Calls handleEvent(event) on all listeners of the given event
        for (let listener of EventSystem.events.find(e => e.name == event).listeners) {
            if (listener.handleEvent) {
                listener.handleEvent(event)
            }
        }
    }
    /**
     * Calls handleEvent(event) to only a specified actor
     * @param {*} event The Event to fire
     * @param {*} actor The Actor to respond
     */
    static fireSingleEvent(event, actor) {
        let listeners = EventSystem.events.find(e => e.name == event).listeners
        if(listeners.includes(actor)) {
            actor.handleEvent(event)
        }
    }
}

window.EventSystem = EventSystem