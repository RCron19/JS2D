class TextComponent extends Component {
    /**
     * Text displaying component
     * @param {*} color Text color
     * @param {*} font Text font
     * @param {*} text Display text
     * @param {*} maxWidth Text max width
     */
    constructor(color = "black", font = Globals.dFont, text = "This is a string of text", maxWidth = 500) {
        super()
        this.color = color
        this.font = font
        this.text = text
        this.maxWidth = maxWidth
    }
    draw(ctx) {
        //Draw text
        ctx.fillStyle = this.color
        ctx.font = this.font
        ctx.fillText(this.text, this.transform.x, this.transform.y, this.maxWidth)
    }
}

window.TextComponent = TextComponent