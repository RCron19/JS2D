class LevelData { // Stores level status for consistency when players return to an area
    static levels = []
    /**
     * Save level data
     * @param {*} level The scene to be saved, should almost always be the currentScene
     */
    static save(level) { // Saves the provided level
        let found = false
        for(let i = 0; i < this.levels.length; i++) {
            if(this.levels[i].levelName == level.levelName){
                this.levels[i] = level
                found = true
            }
        }
        if(!found) {
            this.levels.push(level)
        }
    }
    /**
     * Attempt to load levelData for the provided levelName, creates new instance if not found
     * @param {*} level The level to load or start
     * @returns Whether level was found or not
     */
    static load(level) { // Searches for a level and loads it
        let found = false
        for(let i = 0; i < this.levels.length; i++) {
            if(this.levels[i].levelName == level.levelName){
                found = true
                Engine.nextScene = this.levels[i]
            }
        }
        if(!found) {
            Engine.nextScene = level
        }
        return found
    }
}

window.LevelData = LevelData