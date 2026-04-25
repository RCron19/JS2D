class GunComponent extends Component {
    constructor(damage = 1, sizeX = 100, sizeY = 10, offsetX = 0, offsetY = 0) {
        super()
        this.damage = damage
        this.sizeX = sizeX
        this.sizeY = sizeY
        this.offsetX = offsetX
        this.offsetY = offsetY
        this.aimAngle = 0
        this.usingCrosshair = false
        this.target = null
        this.targetPos = new Vector()
    }
    beginPlay() {
        if (this.parent.getComponent("CrosshairComponent")) {
            this.usingCrosshair = true
            this.target = this.parent.getComponent("CrosshairComponent")
        } else if (GameObject.find("PlayerCharacter")) {
            this.target = GameObject.find("PlayerCharacter")
        }

    }
    draw(ctx) {
        ctx.save()
        ctx.translate(this.transform.x + this.offsetX, this.transform.y + this.offsetY)
        ctx.rotate(this.aimAngle)
        ctx.fillStyle = "gainsboro"
        ctx.strokeStyle = "grey"
        ctx.lineWidth = Globals.lineWidthThin
        ctx.beginPath()
        //ctx.rect((-this.sizeX / 2), (-this.sizeY / 2), this.sizeX, this.sizeY)
        ctx.rect(0, 0, this.sizeX, this.sizeY)
        ctx.fill()
        ctx.stroke()
        ctx.restore()
    }
    update(ctx) {
        if (this.target != null) {
            if (this.usingCrosshair) {
                this.targetPos = this.target.getPosAsVector()
                if (Input.mouseDownThisFrame) {
                    this.fire()
                }
                //console.log(this.targetPos)
            } else {
                this.targetPos = this.target.transform.getPosAsVector()

            }
            this.updateAim()
        }
    }
    updateAim() {
        //translate from world to local space
        let localPos = Vector.sub(this.transform.getPosAsVector(), this.targetPos)
        let rotAngle = Math.atan2(localPos.y, localPos.x) + Math.PI
        this.aimAngle = rotAngle
    }
    fire() {
        new Bullet(this.parent, this.damage, new Vector(100000, 0), this.aimAngle).addToScene(this.transform.x + 1, this.transform.y + 1)
    }
}

window.GunComponent = GunComponent