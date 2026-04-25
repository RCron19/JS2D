class Enemy extends Actor {
    constructor(name = "Enemy") {
        super(name)
        this.addComponent(new Circle("pink", "red", 25))
        this.addComponent(new Physics(10))
        this.statComp = new StatComponent(10, 10)
        this.addComponent(this.statComp)
        this.addComponent(new HealthBar(this.statComp, "red", "black", 10, 100, 0, -50))
        this.damageable = true
        this.layer = 2
        this.addComponent(new AdvancedMovementComponent())
        this.addComponent(new AIController())
    }
}

window.Enemy = Enemy