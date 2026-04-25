class AIController extends Component {
    beginPlay() {
        this.player = GameObject.find("PlayerCharacter")
        this.moveComp = this.parent.getComponent("AdvancedMovementComponent")
        this.mode = "patrolling" // modes: idle, patrolling, pursuing
        this.pointIndex = 0 // the index of the point in the patrolpoints array which will next be approached by the actor
        this.targetPoint = null // the next location that the actor will attempt to reach
        this.samplePoint = new Vector() // sample taken every this.sampleDelay seconds to determine if the actor is stuck
        this.timeToSample = 0
        this.sampleDelay = .5 // Delay between taking samples
        //this.targetPoint = new Vector()
        this.setPatrolPoints([Vector.sub(this.transform.getPosAsVector(), new Vector(300, 0)), Vector.add(this.transform.getPosAsVector(), new Vector(300, 0))])
    }
    update(ctx) {
        if (this.mode == "idle") {
            this.targetPoint = null
        } else if (this.mode == "patrolling") { // update target point to the next patrol point if close enough to previous one
            if (this.patrolPoints.length > 0) {
                if(this.targetPoint) {
                    if(Math.abs(this.transform.x - this.targetPoint.x) < 50) { //Vector.distance(this.transform, this.targetPoint) < 50
                        if(this.pointIndex >= this.patrolPoints.length - 1) {
                            this.pointIndex = 0
                        } else this.pointIndex++
                        this.targetPoint = this.patrolPoints[this.pointIndex]
                    }
                } else {
                    this.pointIndex = 0
                    this.targetPoint = this.patrolPoints[this.pointIndex]
                }
            }
        } else if (this.mode == "pursuing") {
            this.targetPoint = this.player.transform.getPosAsVector()
        }
        if(this.targetPoint !== null) {
            this.approachTarget()
        }
    }
    approachTarget() { // sample position every x seconds to determine if stuck, try jumping
        if(this.targetPoint.x > this.transform.x) {
            this.moveComp.moveRight()
        } else if(this.targetPoint.x < this.transform.x) {
            this.moveComp.moveLeft()
        }
        this.timeToSample += Time.deltaTime
        if(this.timeToSample >= this.sampleDelay) {
            this.timeToSample = 0
            if(Vector.distance(this.transform.getPosAsVector(), this.samplePoint) < 10) {
                this.moveComp.jump()
            }
            this.samplePoint = this.transform.getPosAsVector()
        }
    }
    /**
     * Sets the patrol points for the actor
     * @param {*} points Array of position vectors for the actor to patrol between
     */
    setPatrolPoints(points = []) {
        if(points.length > 0) {
            this.patrolPoints = [...points]
        }
    }
}

window.AIController = AIController