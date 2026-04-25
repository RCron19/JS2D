class AssetPanel extends Actor {
    assets
    constructor(name = "AssetPanel") {
        super(name)
        this.assets = []

    }
    update(ctx) {
        super.update(ctx)

    }
    draw(ctx) {

    }
    drawUI(ctx) {
        super.draw(ctx)
        // let gap = 50
        // let offset = 0
        // for (const asset of this.assets) {
        //     ctx.fillStyle = "black"
        //     ctx.strokeStyle = "black"
        //     ctx.lineWidth = Globals.lineWidthThin
        //     ctx.font = Globals.dFont
        //     ctx.fillText(asset.assetConstructor, Engine.viewportSizeX - 137.5, 37.5 + (gap * offset), 125)
        //     ctx.beginPath()
        //     ctx.rect(Engine.viewportSizeX - 150, (gap * offset), 150, 50)
        //     ctx.stroke()
        //     offset++
        // }

        ctx.strokeStyle = "black"
        ctx.lineWidth = Globals.lineWidthThin
        ctx.beginPath() 
        ctx.rect(Engine.viewportSizeX - 150, 0, 150, Engine.viewportSizeY)
        ctx.stroke()
    }
    addAsset(asset, index) {
        let newAsset = new Asset(asset, index)
        this.assets.push(newAsset)
        this.addComponent(newAsset)
    }
}
window.AssetPanel = AssetPanel