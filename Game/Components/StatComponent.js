class StatComponent extends Component {
    dead
    constructor(maxHealth = 10, startHealth = 10, maxEnergy = 10, startEnergy = 10) {
        super()
        this.maxHealth = maxHealth
        this.currentHealth = startHealth
        this.maxEnergy = maxEnergy
        this.currentEnergy = startEnergy
        this.dead = false
    }
    beginPlay() {
        EventSystem.registerListener("DamageEvent", this)
    }
    update(ctx) {
        if(Input.keysDownThisFrame.includes("DebugHurt")) {
            this.currentHealth -= 1
            console.log(this.currentHealth)
        }
        if(this.currentHealth <= 0) {
            this.currentHealth = 0
            if(!this.dead) {
                this.die()
            }
        }
        if(this.currentEnergy < 0) {
            this.currentEnergy = 0
        }
    }
    resolveDamage(damage, instigator) {
        this.currentHealth -= damage
    }
    // handleEvent(event) {
    //     if (event == "DamageEvent") {

    //     }
    // }
    die() {
        this.dead = true
        this.parent.destroy()
    }
}
window.StatComponent = StatComponent