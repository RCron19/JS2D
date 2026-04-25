class Bullet extends Actor {
    constructor(owner = null, damage = 1, spawnForce = new Vector(10000, 0), spawnRotation = 0, despawnTimer = 10) {
        super("Bullet")
        this.addComponent(new BulletController(owner, damage, spawnForce, spawnRotation, despawnTimer))
        this.addComponent(new Physics(1, .1, .1, 0, false))
        this.addComponent(new Circle("orange", "gold", 2.5))
    }
}

window.Bullet = Bullet