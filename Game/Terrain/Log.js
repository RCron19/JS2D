class Log extends Terrain {
    constructor(length = 1000, height = 50) {
        super("Log")
        this.addComponent(new Rectangle("sandybrown", "saddlebrown", length, height))
    }
}

window.Log = Log