class IntroScene extends Scene {
    beginPlay() {
        super.beginPlay()
        
        //These 3 need to be first for other stuff to work(interact component)
        new PlayerCharacter().addToScene(100, -32, 0)
        this.playerCamera.addComponent(new CameraController(GameObject.find("PlayerCharacter")))
        new UICanvas("UICanvas", GameObject.find("PlayerCharacter")).addToScene()
        
        
        new TransitionDoor(new ReceptionScene("Reception", "slategrey")).addToScene(1620, -25)
        new Fence(150, 500).addToScene(1814.2105263157898, -16.84210526315789, 0.7853981633974483)
        new GrassFloor().addToScene(3400, 550, 0)
        new Fence().addToScene(-50, -100, 0)
        new Log(200, 50).addToScene(624, 24, 0)
        new Door("DoorX", 150, 25, 75, true).addToScene(1400, -25, 0)
        new Fence(150, 300).addToScene(1535, -175, 0)
        new BackgroundTree().addToScene(128.5, 135, 0)
        new BackgroundTree().addToScene(939, 128.5, 0)
        new BackgroundTree().addToScene(1276, 55.5, 0)
        new JumpThroughPlatform(150, 25, "goldenrod", "saddlebrown").addToScene(822, -100, 0)
        new JumpThroughPlatform(150, 25, "goldenrod", "saddlebrown").addToScene(1052, -133, 0)
        new JumpThroughPlatform(150, 25, "goldenrod", "saddlebrown").addToScene(1201, -205, 0)
        new WallPanel(300, 400).addToScene(1620, 59, 0)
        new BackgroundTree().addToScene(2402, 54.5, 0)
        new Fence(300, 25).addToScene(2650, -100, 0)
        new Key("DoorX").addToScene(2320.5, 16, 0)

        // Post Editor Additions
        new WeatherController().addToScene()
        console.log(Engine.currentScene.gameObjects)
    }
}

window.IntroScene = IntroScene