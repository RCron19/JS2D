class HealthBar extends ProgressBar {
    constructor(statComp = null, fill = "blue", stroke = "black", height = 10, width = 100, offsetX = 0, offsetY = 0) {
        super(1.0, fill, stroke, height, width, offsetX, offsetY)
        this.statComp = statComp
        this.height = height
        this.width = width
        this.offsetX = offsetX
        this.offsetY = offsetY
        this.fill = fill
        this.stroke = stroke
    }
    beginPlay() {
        super.beginPlay()
        if (this.statComp) {
            this.maxHealth = this.statComp.maxHealth
            this.currentHealth = this.statComp.currentHealth
        } else {
            this.maxHealth = 1
            this.currentHealth = 1
        }
    }
    update(ctx) {
        this.percent = this.statComp.currentHealth / this.statComp.maxHealth
    }
}

window.HealthBar = HealthBar