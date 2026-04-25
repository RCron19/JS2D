class CameraController extends Controller {
    cameraSpeed = 150
    update(ctx) {
        if (Input.keysdown.includes("MoveCameraUp")) {
            this.parent.move(new Vector(0, -this.cameraSpeed * Time.deltaTime))
        }
        if (Input.keysdown.includes("MoveCameraDown")) {
            this.parent.move(new Vector(0, this.cameraSpeed * Time.deltaTime))
        }
        if (Input.keysdown.includes("MoveCameraLeft")) {
            this.parent.move(new Vector(-this.cameraSpeed * Time.deltaTime, 0))
        }
        if (Input.keysdown.includes("MoveCameraRight")) {
            this.parent.move(new Vector(this.cameraSpeed * Time.deltaTime, 0))
        }
        if (Input.wheelDelta > 0) {
            this.transform.sX += .05
            if(this.transform.sX >= 1) {
                this.transform.sX = 1
            }
        }
        if (Input.wheelDelta < 0) {
            this.transform.sX -= .05
            if(this.transform.sX <= .1) {
                this.transform.sX = .1
            }
        }
    }
}

window.CameraController = CameraController