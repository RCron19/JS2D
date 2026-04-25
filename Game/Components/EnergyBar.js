class EnergyBar extends ProgressBar {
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
            this.maxEnergy = this.statComp.maxEnergy
            this.currentEnergy = this.statComp.currentEnergy
        } else {
            this.maxEnergy = 1
            this.currentEnergy = 1
        }
    }
    update(ctx) {
        this.percent = this.statComp.currentEnergy / this.statComp.maxEnergy
    }
}

window.EnergyBar = EnergyBar