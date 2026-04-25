class InventoryComponent extends Component {
    constructor(slotCount = 10) {
        super()
        this.slotCount = slotCount
        this.slots = []
        this.keys = []
        this.held = null

    }
    addKey(key) {
        if(!this.keys.includes(key)) {
            this.keys.push(key)
        }
    }
    addItem(item) {
        if(this.slots.length < this.slotCount) {
            this.slots.push(item)
        }
    }
    removeItem(item) {
        this.slots = this.slots.filter(i => i != item)
    }
}

window.InventoryComponent = InventoryComponent