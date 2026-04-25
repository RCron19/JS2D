class TransitionDoor extends Actor {
    constructor(toScene = null, locked = false) {
        super("TransitionDoor")
        this.toScene = toScene
        this.locked = locked
        this.blocking = false
        this.delay = 2
        this.timeToDelay = 0
        this.addComponent(new Rectangle("black", "darkslategrey", 100, 150))
        this.interactComp = new InteractComponent("Change Levels")
        this.addComponent(this.interactComp)
    }
    beginPlay() {
        this.player = GameObject.find("PlayerCharacter")
    }
    update(ctx) {
        if(this.timeToDelay < this.delay) {
            this.timeToDelay += Time.deltaTime
        }
        if(Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < 100 && !this.locked) {
            this.interactComp.interactable = true
        } else this.interactComp.interactable = false
        if(this.interactComp.interacting) {
            this.transition()
        }
        super.update(ctx)
    }
    transition() {
        if(this.toScene) {
            //Engine.nextScene = this.toScene
            if(this.timeToDelay >= this.delay) {
                PlayerData.save()
                LevelData.save(Engine.currentScene)
                LevelData.load(this.toScene)
                PlayerData.load()
                this.timeToDelay = 0
            }
        }
    }
}

window.TransitionDoor = TransitionDoor