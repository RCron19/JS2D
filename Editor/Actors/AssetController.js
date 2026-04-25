class AssetController extends Actor {
    constructor(name = "AssetController") {
        super(name)
        this.layer = 2
        this.pickedAsset = null
        this.selectedAsset = null
        this.offset = new Vector()
        this.addComponent(new Circle("lightblue", "blue", 5))
    }
    update(ctx) {
        this.moveTo(Input.mousePositionScene)
        if (Input.keysDownThisFrame.includes("EditorClearAssetSelection") && this.selectedAsset) { // Clear selected asset if clicking blank space (will be overwritten if clicking on a differnent asset)
            this.selectedAsset = null
            GameObject.find("ArgumentPanel").clearActor()
        }
        for (const actor of Engine.currentScene.assetCollection) { // "Pick up" asset
            let hit = Collisions.narrowPhase(this, actor)
            if (hit.blockingHit && Input.mouseDownThisFrame) {
                this.pickedAsset = actor
                this.selectedAsset = actor
                GameObject.find("ArgumentPanel").selectActor(actor)
                this.offset = Vector.sub(this.transform.getPosAsVector(), this.pickedAsset.transform.getPosAsVector())
            }
        }
        if (this.pickedAsset) { // Move with the mouse
            if (Input.keysdown.includes("EditorSnapToGrid")) {
                this.pickedAsset.transform.x = this.transform.x - this.offset.x - ((this.transform.x - this.offset.x) % GameObject.find("Grid").gap)
                this.pickedAsset.transform.y = this.transform.y - this.offset.y - ((this.transform.y - this.offset.y) % GameObject.find("Grid").gap)
            } else {
                this.pickedAsset.transform.x = this.transform.x - this.offset.x
                this.pickedAsset.transform.y = this.transform.y - this.offset.y
            }
        }
        if (Input.mouseUpThisFrame) { // "Set down" asset
            this.pickedAsset = null
        }
        //console.log(this.selectedAsset)
        if (Input.keysDownThisFrame.includes("EditorProcessLevel")) {
            let result = ""
            for (const asset of Engine.currentScene.assetCollection) {
                result += "new " + asset.constructor.name + "("
                let args = [...asset.getComponent("AssetDataComponent").args]
                console.log(args)
                // Trim whitespace and attempt to convert to number
                if (!args.length <= 1 || !args[0].length < 1) {
                    for (let i = 0; i < args.length; i++) {
                        //args[i] = args[i].trim()
                        let num = parseFloat(args[i])
                        if (isNaN(num)) {
                            result += "\"" + args[i] + "\""
                        } else result += num
                        if (i < args.length - 1) {
                            result += ", "
                        }
                    }
                }
                result += ").addToScene(" + asset.transform.x + ", " + asset.transform.y + ", " + asset.transform.r + ")\n"
            }
            // Trigger download
            let blob = new Blob([result], { type: "text/plain" })
            let url = window.URL.createObjectURL(blob)
            let a = document.createElement("a")
            a.href = url
            a.download = "LevelData.txt"
            document.body.appendChild(a)
            a.click()
            window.URL.revokeObjectURL(url)
            a.remove()
        }
    }
}

window.AssetController = AssetController