class Input { // Data class for handling input functions
  static inputs = {  // Define input and related action here
    "KeyP": "EditorClearAssetSelection",
    "KeyL": "EditorSnapToGrid",
    "KeyK": "EditorProcessLevel",
    "Space": "Jump",
    "ShiftLeft": "Sprint",
    "ArrowUp": "MoveCameraUp",
    "ArrowDown": "MoveCameraDown",
    "ArrowLeft": "MoveCameraLeft",
    "ArrowRight": "MoveCameraRight",
    "KeyF": "Interact",
    "KeyR": "Reload",
    "KeyW": "MoveUp",
    "KeyS": "MoveDown",
    "KeyA": "MoveLeft",
    "KeyD": "MoveRight",
    "KeyO": "DebugMode",
    "KeyH": "DebugHurt"
  }
  static keysdown = [] // Check these variables to enable functionality from inputs
  static keysUpThisFrame = []
  static keysDownThisFrame = []
  static mousePositionScene = { x: 0, y: 0 }
  static mousePositionViewport = { x: 0, y: 0 }
  static mouseUpThisFrame = false
  static mouseDownThisFrame = false
  static mouseDown = false
  static wheelDelta = 0;

  static keydown(event) { // Adds pressed keys to list of currently down keys
    if (!Input.keysdown.includes(Input.inputs[event.code])) {
      Input.keysDownThisFrame.push(Input.inputs[event.code])
      Input.keysdown.push(Input.inputs[event.code])
    }
  }

  static keyup(event) { // Removes released keys from list of curently down keys
    let index = Input.keysdown.indexOf(Input.inputs[event.code])
    Input.keysUpThisFrame.push(Input.inputs[event.code])
    Input.keysdown.splice(index, 1)
  }

  static mousemove(event) { // Update mouse position in engine based on position in browser
    // Input.mousePosition.x = event.clientX
    // Input.mousePosition.y = event.clientY
    Input.mousePositionViewport.x = event.clientX - ((window.innerWidth - Engine.viewportSizeX) / 2) + .5
    Input.mousePositionViewport.y = event.clientY - ((window.innerHeight - Engine.viewportSizeY) / 2) + .5
    Input.mousePositionScene.x = (event.clientX - ((window.innerWidth - Engine.viewportSizeX) / 2) + .5 + (Engine.currentScene.playerCamera.transform.x)) / Engine.currentScene.playerCamera.transform.sX
    Input.mousePositionScene.y = (event.clientY - ((window.innerHeight - Engine.viewportSizeY) / 2) + .5 + (Engine.currentScene.playerCamera.transform.y)) / Engine.currentScene.playerCamera.transform.sX
  }
  static mousedown(event) {
    Input.mouseDownThisFrame = true
    Input.mouseDown = true
  }
  static mouseup(event) {
    Input.mouseUpThisFrame = true
    Input.mouseDown = false
  }
  static wheel(event) {
    Input.wheelDelta = event.wheelDelta
  }
  static update() {
    Input.mouseUpThisFrame = false
    Input.mouseDownThisFrame = false
    Input.wheelDelta = 0
    Input.keysUpThisFrame = []
    Input.keysDownThisFrame = []
  }
}

window.Input = Input