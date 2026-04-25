class PlayerController extends Component {
    constructor(invComp) {
        super()
        this.invComp = invComp
    }
    beginPlay() {

    }
    update(ctx) {
        if(Input.keysDownThisFrame.includes("Interact")) {
            EventSystem.fireEvent("Interact")
        }
    }
    hit(object, hit) {
        DamageSystem.ApplyDamage(this.parent, object, 1)
    }
    draw(ctx) {
        ctx.fillStyle = "darkslategrey"
        ctx.strokeStyle = "black"
        ctx.beginPath()
        ctx.rect(this.transform.x - 32.5, this.transform.y - 12.5, 65, 75)
        ctx.fill()
        ctx.stroke()
    }
}
window.PlayerController = PlayerController