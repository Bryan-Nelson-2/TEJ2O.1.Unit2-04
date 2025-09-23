/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Bryan
 * Created on: Sep 2025
 * This program shows the temperature when button A is pressed
*/

// Variable for temperature
let Temperature: number

basic.clearScreen()
basic.showIcon(IconNames.Happy)
basic.pause(1000)

// when button A is pressed the temperature is shown

input.onButtonPressed(Button.A, function () {
    Temperature = input.temperature()
    basic.clearScreen()
    basic.showString('The temperature is' + Temperature  )
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)

})
