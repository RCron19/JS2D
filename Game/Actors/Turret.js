class Turret extends Actor {
    constructor(initialAngle = 0, range = 500, arcRange = Math.PI * 2, fireDelay = 1, damageable = true, health = 10) {
        super("Turret")
        this.damageable = damageable
        this.statComp = new StatComponent(health, health)
        this.addComponent(this.statComp)
        this.addComponent(new HealthBar(this.statComp, "red", "black", 10, 100, 0, -100))
        this.fireDelay = fireDelay
        this.timeToDelay = 0
        this.range = range
        this.idling = true
        this.gun = new GunComponent(1, 100, 10, 5, 5)
        this.player = GameObject.find("PlayerCharacter")
        this.gun.aimAngle = initialAngle
        this.addComponent(new TurretController(fireDelay, range, this.player))
        this.addComponent(new Circle("darkgrey", "darkslategrey", 50))
        this.addComponent(this.gun)
    }
}

window.Turret = Turret