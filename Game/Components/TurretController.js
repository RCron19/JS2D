class TurretController extends Component {
    constructor(fireDelay = 1, range = 100, player = null) {
        super()
        this.fireDelay = fireDelay
        this.timeToDelay = 0
        this.range = range
        this.player = player
    }
    update(ctx) {
        if(this.player) {
            if(Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < this.range) {
                this.timeToDelay += Time.deltaTime
                if(this.timeToDelay >= this.fireDelay) {
                    this.parent.gun.fire()
                    this.timeToDelay = 0
                }
            } else {
                if(this.idling) {

                }
            }
        }
    }
}

window.TurretController = TurretController