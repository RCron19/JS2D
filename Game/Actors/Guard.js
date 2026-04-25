class Guard extends Character {
    constructor(name = "Guard") {
        super(name)
        this.addComponent(new Circle("blue", "green", 20))
        this.addComponent(new Physics())
    }
}

window.Guard = Guard