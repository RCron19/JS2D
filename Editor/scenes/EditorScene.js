class EditorScene extends Scene {
    assetCollection = []
    constructor(assets, levelData = null) {
        super()
        this.assets = assets
        if (levelData.length > 0) {
            this.levelData = levelData
        } else this.levelData = null

    }
    beginPlay() {
        super.beginPlay()
        this.playerCamera.addComponent(new CameraController())
        new Grid("Grid", 100).addToScene()
        let assetPanel = new AssetPanel()
        assetPanel.addToScene()
        new ArgumentPanel().addToScene()
        new AssetController().addToScene(0, 0)
        if (this.levelData) { // Load provided level if applicable
            let lines = this.levelData.split("\n")
            for (let line of lines) {
                line = line.trim()
                if (line != "") {
                    let period = line.indexOf(".")
                    let firstPeren = line.indexOf("(")
                    let closePeren = line.indexOf(")")
                    let construct = line.substring(0, period)//line.substring(0, firstPeren + 1) + ")"
                    let args = line.substring(firstPeren + 1, closePeren)
                    args = args.split(",")
                    for (let i = 0; i < args.length; i++) {
                        args[i] = args[i].trim()
                        let num = parseFloat(args[i])
                        args[i] = isNaN(num) ? args[i] : num
                    }
                    let add = "assetToSpawn" + line.substring(period)
                    let assetToSpawn = eval(construct)
                    assetToSpawn.addComponent(new AssetDataComponent(args))
                    eval(add)
                    Engine.currentScene.assetCollection.push(assetToSpawn)
                    console.log(add)
                }
            }
        }
        let i = 0
        for (const assetName of this.assets) {
            let Constructor = window[assetName]
            if (Constructor) {
                assetPanel.addAsset(Constructor, i)
            } else {
                console.log('${assetName} not found')
            }
            i++
        }
        //console.log(this.assetCollection)
    }
    update(ctx) { // Override update to prevent assets from updating
        GameObject.find("Camera").update(ctx)
        GameObject.find("AssetPanel").update(ctx)
        GameObject.find("AssetController").update(ctx)
        GameObject.find("ArgumentPanel").update(ctx)

        this.assetCollection = this.assetCollection.filter(g => !g.markedForDestroy)
        this.gameObjects = this.gameObjects.filter(g => !g.markedForDestroy)
        this.actors = this.actors.filter(g => !g.markedForDestroy)
        this.terrain = this.terrain.filter(g => !g.markedForDestroy)
    }
}

window.EditorScene = EditorScene