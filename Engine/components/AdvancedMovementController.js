class AdvancedMovementController extends Component { //Applies input to an advancedmovementcomponent on the same actor
    beginPlay() {
        this.movementComponent = this.parent.getComponent("AdvancedMovementComponent")
    }
    update(ctx) {
        if (Input.keysdown.includes("MoveLeft")) {
            this.movementComponent.moveLeft()
        }
        if (Input.keysdown.includes("MoveRight")) {
            this.movementComponent.moveRight()
        }
        if (Input.keysdown.includes("Jump") && this.parent.physics.onGround) {
            this.movementComponent.jump()
        }
    }
}

window.AdvancedMovementController = AdvancedMovementController