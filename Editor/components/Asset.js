class Asset extends Component {
    constructor(assetConstructor = null, index = 0) {
        if (assetConstructor) {
            super()
            this.assetConstructor = assetConstructor
            this.assetName = assetConstructor.name
            this.sizeX = 150
            this.sizeY = 5
            this.index = index
            this.hovered = false
            this.gap = 50
        }
    }
    update(ctx) {
        if (
            Input.mousePositionViewport.x < Engine.viewportSizeX &&
            Input.mousePositionViewport.x > Engine.viewportSizeX - 150 &&
            Input.mousePositionViewport.y < this.gap * (this.index + 1) &&
            Input.mousePositionViewport.y > 0 + this.gap * this.index
        ) {
            this.hovered = true
        } else this.hovered = false
        if (Input.mouseDownThisFrame && this.hovered) {
            let userInput = prompt("Constructor Arguments? (arg1, arg2, arg3)")
            if(userInput.length > 0) {
                let args = userInput.split(",")
                // Trim whitespace and attempt to convert to number
                for (let i = 0; i < args.length; i++) {
                    args[i] = args[i].trim()
                    let num = parseFloat(args[i])
                    args[i] = isNaN(num) ? args[i] : num
                    // if(isNaN(num)) {
                    //     args[i] = "\"" + args[i] + "\"" 
                    // } else args[i] = num 
                }
                this.spawnAsset(args)
            } else this.spawnAsset()
        }
    }
    draw(ctx) {
        ctx.fillStyle = "black"
        ctx.strokeStyle = "black"
        ctx.lineWidth = Globals.lineWidthThin
        ctx.font = Globals.dFont
        ctx.fillText(this.assetName, Engine.viewportSizeX - 137.5, 37.5 + (this.gap * this.index), 125)
        ctx.beginPath()
        ctx.rect(Engine.viewportSizeX - 150, (this.gap * this.index), 150, 50)
        ctx.stroke()
    }
    spawnAsset(args = []) {
        let assetToSpawn
        if (args.length < 1) {
            assetToSpawn = new this.assetConstructor()
        } else {
            assetToSpawn = new this.assetConstructor(...args)
        }
        assetToSpawn.addComponent(new AssetDataComponent(args))
        assetToSpawn.addToScene(GameObject.find("AssetController").transform.x, GameObject.find("AssetController").transform.y)
        Engine.currentScene.assetCollection.push(assetToSpawn)
        GameObject.find("ArgumentPanel").actor = assetToSpawn
        console.log(Engine.currentScene.assetCollection)
    }

}

window.Asset = Asset