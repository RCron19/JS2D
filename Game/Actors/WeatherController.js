class WeatherController extends Actor {
    constructor(name = "WeatherController") {
        super(name)
        this.addComponent(new LightningEffect())
        this.addComponent(new RainEffect())
        this.layer = -2

    }
    update(ctx) {
        this.transform.x = Engine.currentScene.playerCamera.transform.x
        this.transform.y = Engine.currentScene.playerCamera.transform.y
        super.update(ctx)
    }
}

window.WeatherController = WeatherController