class DamageSystem {
    /**
     * Calls the resolveDamage(damage, instigator) on a specified Actor
     * @param {*} instigator The Actor causing the damage
     * @param {*} hitActor The Actor receiving the damage
     * @param {*} damage The damage done(float)
     */
    static ApplyDamage(instigator, hitActor, damage) {
        if (hitActor instanceof Actor && hitActor.damageable) {
            hitActor.resolveDamage(damage, instigator)
        }
    }

}

window.DamageSystem = DamageSystem