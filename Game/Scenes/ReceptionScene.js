class ReceptionScene extends Scene {
    beginPlay() {
        super.beginPlay()
        
        new PlayerCharacter().addToScene(100 , 74, 0)
        this.playerCamera.addComponent(new CameraController(GameObject.find("PlayerCharacter")))
        new UICanvas("UICanvas", GameObject.find("PlayerCharacter")).addToScene()

        new JumpThroughPlatform(750, 50, "grey", "lightslategrey").addToScene(1063.3333333333335, 175, 0)
        new Fence(75, 1500).addToScene(2196.666666666667, 187.77777777777777, 0)
        new Fence(75, 1500).addToScene(2201.1111111111113, 498.88888888888897, 0)
        new Fence(1000, 10000).addToScene(-3546.0000000000064, -600, 0)
        new Fence(1000, 1000).addToScene(400, 650, 0)
        new Fence(10000, 2000).addToScene(-1100, 350, 0)
        new WallComputer(150, 150).addToScene(400, 0, 0)
        new Door("Door1", 150, 25, 75, false).addToScene(600, 75, 0)
        new Fence(100, 25).addToScene(600, -50, 0)
        new Fence(2000, 750).addToScene(819, 1216, 0.4363323129985824)
        new Door("Door2", 150, 25, 75, true).addToScene(1438.8888888888891, 311.11111111111114, 0)
        new Elevator(true, [162, 475]).addToScene(3050, 162, 0)
        new Fence(75, 1500).addToScene(3905.0000000000036, 187.50000000000017, 0)
        new Fence(75, 1500).addToScene(3920.000000000003, 499, 0)
        new Door("Door3", 150, 25, 75, true).addToScene(3420.000000000003, 72.50000000000007, 0)
        new Fence(100, 25).addToScene(3420.000000000003, -57.50000000000005, 0)
        new Turret().addToScene(2444.285714285717, -81.42857142857152, 0)
        new Fence(100, 25).addToScene(1938.5714285714305, -50.00000000000005, 0)
        new Fence(1000, 10000).addToScene(6683.214285714296, -600, 0)
        new Fence(1000, 250).addToScene(1568.57142857143, -784.2857142857151, 0)
        new BreakBlock("Panel1").addToScene(1566.2857142857158, -117.14285714285727, 0)
        new AccessPanel("Panel1").addToScene(1791.4285714285732, 34.28571428571432, 0)
        new Enemy().addToScene(2182.857142857145, 408.571428571429, 0)
        new WallComputer(75, 75, ">service elevator online").addToScene(2816.722689075633, 11.092436974789955, 0)
        new Fence(1000, 10000).addToScene(3319.0909090909113, 1007.272727272728, 0)
        new Turret().addToScene(4058.0000000000027, 251.0000000000002, 0)
        new Turret().addToScene(4223.000000000004, 259.0000000000002, 0)
        new Turret().addToScene(4399.000000000004, 261.0000000000002, 0)
        new TransitionDoor(new IntroScene("Unknown Location", "midnightblue")).addToScene(100, 50)


        // Post Editor Additions
        new GunPickup().addToScene(1566, -150)
    }
}

window.ReceptionScene = ReceptionScene