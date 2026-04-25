class ProgressBar extends Component {
    /**
     * Rectangle filled by a percentage from left to right
     * @param {*} percent Percent fullness
     * @param {*} fill Progress color
     * @param {*} stroke Outline color
     * @param {*} height Bar height
     * @param {*} width Bar width
     * @param {*} offsetX X offset
     * @param {*} offsetY Y offset
     */
    constructor(percent = 1.0, fill = "blue", stroke = "black", height = 10, width = 100, offsetX = 0, offsetY = 0) {
        super()
        this.percent = percent
        this.height = height
        this.width = width
        this.offsetX = offsetX
        this.offsetY = offsetY
        this.fill = fill
        this.stroke = stroke
    }
    draw(ctx) {
        // Health Fill
        ctx.fillStyle = this.fill
        ctx.beginPath()
        ctx.rect(((this.transform.x + this.offsetX) - (this.width / 2)), ((this.transform.y + this.offsetY) - (this.height / 2)), (this.width * this.percent), this.height)
        ctx.fill()
        // Empty Fill
        ctx.strokeStyle = this.stroke
        ctx.lineWidth = Globals.lineWidthThin
        ctx.beginPath()
        ctx.rect(((this.transform.x + this.offsetX) - (this.width / 2)), ((this.transform.y + this.offsetY) - (this.height / 2)), this.width, this.height)
        ctx.stroke()
    }
}

window.ProgressBar = ProgressBar