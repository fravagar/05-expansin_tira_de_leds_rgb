let strip = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
strip.showRainbow(1, 360)
strip.setBrightness(125)
basic.forever(function () {
    strip.rotate(1)
    strip.show()
    basic.pause(100)
})
