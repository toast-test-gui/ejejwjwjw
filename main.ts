basic.forever(function () {
    music.play(music.stringPlayable("C5 B A G F G A B ", 330), music.PlaybackMode.LoopingInBackground)
    basic.showString("Stranger Things")
    basic.showLeds(`
        # . # . #
        . # # # .
        # # # # #
        . # # # .
        # . # . #
        `)
    basic.clearScreen()
    basic.showIcon(IconNames.Target)
})
