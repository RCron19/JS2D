class BulletController extends Component {
    constructor(owner = null, damage = 1, spawnForce = new Vector(10000, 0), spawnRotation = 0, despawnTimer = 10) {
        super()
        this.owner = owner
        this.damage = damage
        this.spawnForce = Vector.rotate(spawnForce, spawnRotation)
        this.despawnTimer = despawnTimer
        this.timeToDespawn = 0
    }
    beginPlay() {
        this.parent.physics.applyForce(this.spawnForce)
    }
    update(ctx) {
        this.timeToDespawn += Time.deltaTime
        if(this.timeToDespawn >= this.despawnTimer) {
            this.parent.destroy()
        }
    }
    hit(object, hit) {
        if(object != this.owner && object.blocking) {
            if(object.damageable) {
                DamageSystem.ApplyDamage(this.parent, object, this.damage)
            }
            this.parent.destroy()
        } else {
            this.blocking = false
        }
    }
    draw(ctx) {

    }
}
window.BulletController = BulletController