///////////////////////////////////////////////////////////
//
// Editor Imports
//
///////////////////////////////////////////////////////////

import "../Engine/Engine.js"
import "./scenes/EditorScene.js"
import "./Actors/AssetPanel.js"
import "./Actors/Grid.js"
import "./components/Asset.js"
import "./Actors/AssetController.js"
import "./Actors/ArgumentPanel.js"
import "./components/AssetDataComponent.js"
import "./components/CameraController.js"

///////////////////////////////////////////////////////////
//
// End Editor Imports
//
///////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////
//
//
// Import all game assets here
//
//
///////////////////////////////////////////////////////////

import "../Game/Scenes/IntroScene.js"
import "../Game/Scenes/ReceptionScene.js"

import "../Game/Actors/Character.js"
import "../Game/Actors/PlayerCharacter.js"
import "../Game/Actors/Guard.js"
import "../Game/Actors/UIText.js"
import "../Game/Actors/WeatherController.js"
import "../Game/Actors/Door.js"
import "../Game/Actors/Key.js"
import "../Game/Actors/JumpThroughPlatform.js"
import "../Game/Actors/TransitionDoor.js"
import "../Game/Actors/Enemy.js"
import "../Game/Actors/AccessPanel.js"
import "../Game/Actors/Pickup.js"
import "../Game/Actors/GunPickup.js"
import "../Game/Actors/Bullet.js"
import "../Game/Actors/Turret.js"
import "../Game/Actors/Elevator.js"
import "../Game/Actors/BreakBlock.js"

import "../Game/UI/UICanvas.js"
import "../Game/UI/UIWidget.js"
import "../Game/UI/StatPanel.js"
import "../Game/UI/ContextPanel.js"
import "../Game/UI/PopUpPanel.js"

import "../Game/Components/HealthBar.js"
import "../Game/Components/EnergyBar.js"
import "../Game/Components/StatComponent.js"
import "../Game/Components/LightningEffect.js"
import "../Game/Components/RainEffect.js"
//import "../Game/Components/CameraController.js"
import "../Game/Components/InteractComponent.js"
import "../Game/Components/InventoryComponent.js"
import "../Game/Components/GunComponent.js"
import "../Game/Components/CrosshairComponent.js"
import "../Game/Components/PanelController.js"
import "../Game/Components/BulletController.js"
import "../Game/Components/DoorController.js"
import "../Game/Components/TurretController.js"
import "../Game/Components/PlayerController.js"
import "../Game/Components/PanelReciever.js"

import "../Game/Terrain/Log.js"
import "../Game/Terrain/GrassFloor.js"
import "../Game/Terrain/Fence.js"
import "../Game/Terrain/WallPanel.js"
import "../Game/Terrain/BackgroundTree.js"
import "../Game/Terrain/WallComputer.js"
import "../Game/Terrain/BackgroundRect.js"
import "../Game/Terrain/ForegroundRect.js"
import "../Game/Terrain/BackgroundCircle.js"
import "../Game/Terrain/ForegroundCircle.js"
import "../Game/Terrain/Desk.js"

import "../Game/static/PlayerData.js"
///////////////////////////////////////////////////////////
//
// End imports
//
///////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////
//
// Add the constructor names of all objects you would 
// like access to in the editor to the assets array
//
// Also update the levelData variable with your
// leveldata.txt's content if you have a previous
// scene you would like to load
//
///////////////////////////////////////////////////////////

let assets = [ // Maximum 15 at a time
    //"Object1",
    //"Object2"
    //"Log",
    //"Guard",
    "Enemy",
    "PlayerCharacter",
    //"GrassFloor",
    "Fence",
    "Door",
    "JumpThroughPlatform",
    //"WallPanel",
    //"BackgroundTree",
    //"Key",
    "TransitionDoor",
    "WallComputer",
    "BackgroundRect",
    "ForegroundRect",
    "BackgroundCircle",
    "ForegroundCircle",
    "AccessPanel",
    "Turret",
    "Elevator",
    "BreakBlock"
]


// `new Log(dsa).addToScene(147, 284, 0)
// new Guard(asd).addToScene(317, 465, 0)
// new PlayerCharacter(asd, asd, asd).addToScene(153, 197, 0)`
let levelData = `new JumpThroughPlatform(750, 50, "grey", "lightslategrey").addToScene(1063.3333333333335, 175, 0)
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
`

///////////////////////////////////////////////////////////
//
// End assets
//
///////////////////////////////////////////////////////////

Engine.nextScene = new EditorScene(assets, levelData)
Engine.setup("R-Engine Scene Editor", 1000, 750) 