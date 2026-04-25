class PlayerData {
    static inventory
    static keys
    static started = false
    static save() {
        this.started = true
        let player = GameObject.find("PlayerCharacter")
        this.inventory = player.getComponent("InventoryComponent").slots
        this.keys = player.getComponent("InventoryComponent").keys
    }
    static load() {
        if (this.started) {
            let player = GameObject.find("PlayerCharacter")
            player.getComponent("InventoryComponent").slots = this.inventory
            player.getComponent("InventoryComponent").keys = this.keys
        }
    }
}

window.PlayerData = PlayerData