class RainEffect extends Component {
    constructor(r = Math.PI / 2.1, dropLength = 50) {
        super()
        this.raining = true
        this.r = r
        this.dropLength = dropLength
        this.gap = 50
        this.progress = 0
    }
    update(ctx) {
        this.progress += 5
        if(this.progress > 100) this.progress = 0
    }
    draw(ctx) {
        if (this.raining) {
            ctx.save()
            //ctx.translate(this.transform.x - 50, this.transform.y - 50)
            ctx.translate(-500, -750)
            ctx.rotate(this.r)


            for (let i = 0; i < 75; i++) {
                for (let c = 0; c < 11; c++) {
                    ctx.beginPath()
                    ctx.strokeStyle = "lightskyblue"
                    ctx.lineWidth = Globals.lineWidthThin
                    ctx.moveTo(-(this.dropLength / 2) + (c * (this.gap * 2)  + this.progress), -(i * (this.gap)))
                    ctx.lineTo((this.dropLength / 2) + (c * (this.gap * 2)  + this.progress), -(i * (this.gap)))
                    ctx.stroke()
                }
            }


            ctx.restore()
        }
    }
}

window.RainEffect = RainEffect