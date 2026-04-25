class Key extends Actor {
    constructor(door = "DoorX") {
        super("Key")
        this.blocking = false
        this.door = door
        this.addComponent(new Circle("gold", "yellow", 25))
    }
    hit(object, hit) {
        if (object instanceof PlayerCharacter) {
            object.getComponent("InventoryComponent").addKey(this.door)
            GameObject.find("UICanvas").getComponent("PopUpPanel").sendMessage("Picked up a Key")
            this.destroy()
        }
    }
}

window.Key = Key