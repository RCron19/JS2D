class Component { // Base class for all components that provide functionality to actors

    parent = null // The currently attached to actor
    started // Whether the component has started or not

    constructor() {
        this.started = false
    }
    beginPlay() {
        this.started = true
    }
    get transform() { // Easily get transform values
        return this.parent.transform
    }
}

window.Component = Component