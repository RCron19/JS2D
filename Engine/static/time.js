class Time { // Data class for time and frame data
    static msBetweenFrames = 10 // Tick rate of the game
    static fps = 1000 / Time.msBetweenFrames // Frames per second
    static deltaTime = Time.msBetweenFrames / 1000 // Functional time unit for use in coding
}

window.Time = Time