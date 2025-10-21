controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (TheGround.overlapsWith(Monkey)) {
        THEY = -60
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (true) {
        Jumper = false
        THEY = -100
        pause(5000)
        Jumper = true
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    LEFT = true
    Monkey.setImage(img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . f f 
        c c c c c d d d e e f c . f e f 
        . f d d d d d e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f e f 
        . . . f e f f e f e e e e f f . 
        . . . f e f f e f e e e e f . . 
        . . . f d b f d b f f e f . . . 
        . . . f d d c d d b b d f . . . 
        . . . . f f f f f f f f f . . . 
        `)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    LEFT = false
    Monkey.setImage(img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d f d d f d c . 
        . . . c d b e e d d d d e e d c 
        f f . c d b e e d d c d d d d c 
        f e f . c f e e d d d c c c c c 
        f e f . . f f e e d d d d d f . 
        f e f . f e e e e f f f f f . . 
        f e f f e e e e e e e f . . . . 
        . f f e e e e f e f f e f . . . 
        . . f e e e e f e f f e f . . . 
        . . . f e f f b d f b d f . . . 
        . . . f d b b d d c d d f . . . 
        . . . f f f f f f f f f . . . . 
        `)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    game.gameOver(false)
})
let MonkeyX = 0
let MonkeyY = 0
let projectile2: Sprite = null
let projectile: Sprite = null
let THEY = 0
let LEFT = false
let TheGround: Sprite = null
let Monkey: Sprite = null
let Jumper = false
scene.setBackgroundColor(14)
info.setScore(0)
let Scale = 0
let Started = false
Jumper = true
Monkey = sprites.create(img`
    . . . . f f f f f . . . . . . . 
    . . . f e e e e e f . . . . . . 
    . . f d d d d e e e f . . . . . 
    . c d f d d f d e e f f . . . . 
    . c d f d d f d e e d d f . . . 
    c d e e d d d d e e b d c . . . 
    c d d d d c d d e e b d c . f f 
    c c c c c d d d e e f c . f e f 
    . f d d d d d e e f f . . f e f 
    . . f f f f f e e e e f . f e f 
    . . . . f e e e e e e e f f e f 
    . . . f e f f e f e e e e f f . 
    . . . f e f f e f e e e e f . . 
    . . . f d b f d b f f e f . . . 
    . . . f d d c d d b b d f . . . 
    . . . . f f f f f f f f f . . . 
    `, SpriteKind.Player)
TheGround = sprites.create(img`
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    77777777777777777777
    ffffffffffffffffffff
    `, SpriteKind.Enemy)
let thewalls = sprites.create(img`
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    7..................7
    ....................
    ....................
    `, SpriteKind.Enemy)
let UFO = sprites.create(img`
    ...................
    ...................
    ...................
    ...................
    ......ffffffff.....
    ....ff9999999ff....
    ....f9222992229f...
    ...f99222992229f...
    ..ff99922992299ff..
    .ff9999229922999f..
    fff999922992299ffff
    fdff9999999999ffddf
    fddff9999999fffdddf
    fddddffffffffdddddf
    ffdddddddddddddddff
    .fddddddddddddddff.
    ..ffffddddddddff...
    .....ffffffffff....
    ...................
    ...................
    ...................
    ...................
    `, SpriteKind.Enemy)
UFO.setBounceOnWall(true)
UFO.setVelocity(125, 0)
UFO.y += -30
thewalls.setScale(8.77, ScaleAnchor.Middle)
TheGround.setScale(8, ScaleAnchor.Middle)
Monkey.setPosition(18, 81)
controller.moveSprite(Monkey, 100, 0)
LEFT = false
let EVILTV = sprites.create(img`
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    .............................fffffffffff...................................
    ..........................fff99999999999fff................................
    .........................f99999999999999999f...............................
    .......................ff9999999999999999999ff.............................
    ......................f99999999999999999999999f............................
    .....................f9999922999999999922999999f...........................
    ....................f999999922999999992299999999f..........................
    ....................f999999992299999922999999999f..........................
    ...................f99999999992299992299999999999f.........................
    ..................f9999999999992999929999999999999f........................
    ..................f9999999999999999999999999999999f........................
    ..................f9999999992222999922229999999999f........................
    .................f999999999992229999222999999999999f.......................
    .................f999999999992239999223999999999999f.......................
    .................f999999999992229999222999999999999f.......................
    .............fffff999999999992229999222999999999999f.......................
    ...........fffdddf999999999992229999222999999999999ffffff..................
    ..........ffdddddf999999999999999999999999999999999fddddff.................
    .........ffddddddf999999999999999999999999999999999fdddddff................
    .........fddddddddf9999999922999999999922999999999fdddddddf................
    .........fdddddddddff999999922999999992299999999ffdddddddddf...............
    .........fdddddddddddff99999922222222229999999ffdddddddddddf...............
    .........fdddddddddddddff9999999999999999999ffdddddddddddddf...............
    .........ffddddddddddddddfffffffffffffffffffdddddddddddddddf...............
    ..........fddddddddddddddddddddddddddddddddddddddddddddddddf...............
    ...........fddddddddddddddddddddddddddddddddddddddddddddddff...............
    ...........ffdddddddddddddddddddddddddddddddddddddddddddddf................
    .............fdddddddddddddddddddddddddddddddddddddddddddff................
    .............ffdddddddddddddddddddddddddddddddddddddddddff.................
    ..............ffddddddddddddddddddddddddddddddddddddddff...................
    ...............fffdddddddddddddddddddddddddddddddddddff....................
    ..................ffffdddddddddddddddddddddddddddddfff.....................
    .....................ffffdddddddddddddddddddddddfff........................
    ........................ffffffffddddddddddddfffff..........................
    ...............................ffffffffffffff..............................
    ...........................................................................
    ...........................................................................
    ...........................................................................
    `, SpriteKind.Enemy)
EVILTV.setPosition(56, 15)
animation.runMovementAnimation(
EVILTV,
animation.animationPresets(animation.parachuteRight),
2500,
false
)
timer.after(2500, function () {
    EVILTV.sayText("HEY!!! ", 1000, true)
    timer.after(1000, function () {
        EVILTV.sayText("GET LOST!", 2000, true)
        timer.after(2000, function () {
            Monkey.sayText("ooh ooh ah ah ah", 2000, false)
            Started = true
        })
    })
})
forever(function () {
    if (Started) {
        for (let index = 0; index < 5; index++) {
            projectile = sprites.createProjectileFromSide(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . 3 1 3 . . . . . . . 
                . . . . . . 3 1 3 . . . . . . . 
                . . . . . . 2 1 3 2 . . . . . . 
                . . . . . . 2 1 3 2 . . . . . . 
                . . . . . 2 3 1 1 3 . . . . . . 
                . . . . . 2 1 1 1 3 2 . . . . . 
                . . . . . 3 1 1 1 1 2 . . . . . 
                . . . . 2 1 1 1 1 1 1 2 . . . . 
                . . . . 2 1 1 1 1 1 1 2 . . . . 
                . . . . 2 1 1 1 1 1 1 2 . . . . 
                . . . . 2 1 1 1 1 1 1 2 . . . . 
                . . . . . 2 1 1 1 1 2 . . . . . 
                . . . . . . 2 2 2 2 . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, 0, 70)
            projectile.setPosition(UFO.x, UFO.y)
            pause(300 - Scale / 100)
        }
        pause(8000 - Scale)
    }
})
forever(function () {
    console.log(THEY)
    Monkey.vy = THEY
    if (1 < THEY) {
        if (LEFT) {
            Monkey.setImage(img`
                . . . . f f f f f . . . . . . . 
                . . . f e e e e e f f f . . . . 
                . . f d d d e e e e d d f . . . 
                . c d d d d d e e e b d c . . . 
                . c d d d d d d e e b d c . . . 
                c d d f d d f d e e f c . f f . 
                c d d f d d f d e e f . . f e f 
                c d e e d d d d e e f . . f e f 
                . f d d d c d e e f f . . f e f 
                . . f f f d e e e e e f . f e f 
                . . . . f e e e e e e e f f f . 
                . . . . f f e e e e e b f f . . 
                . . . f e f f e e c d d f f . . 
                . . f d d b d d c f f f . . . . 
                . . f d d c d d d f f . . . . . 
                . . . f f f f f f f . . . . . . 
                `)
        } else {
            Monkey.setImage(img`
                . . . . . . . f f f f f . . . . 
                . . . . f f f e e e e e f . . . 
                . . . f d d e e e e d d d f . . 
                . . . c d b e e e d d d d d c . 
                . . . c d b e e d d d d d d c . 
                . f f . c f e e d f d d f d d c 
                f e f . . f e e d f d d f d d c 
                f e f . . f e e d d d d e e d c 
                f e f . . f f e e d c d d d f . 
                f e f . f e e e e e d f f f . . 
                . f f f e e e e e e e f . . . . 
                . . f f b e e e e e f f . . . . 
                . . f f d d c e e f f e f . . . 
                . . . . f f f c d d b d d f . . 
                . . . . . f f d d d c d d f . . 
                . . . . . . f f f f f f f . . . 
                `)
        }
    } else if (THEY < -0.2) {
        if (LEFT) {
            Monkey.setImage(img`
                . . . . f f f f f . . . . . . . 
                . . . f e e e e e f . . . . . . 
                . . f d d d d e e e f . . . . . 
                . c d f d d f d e e f . . . . . 
                . c d f d d f d e e f f . . . . 
                c d e e d d d d e e d d f . . . 
                c d d d d c d d e e b d c . . . 
                c c c c c d d e e e b d c . f f 
                . f d d d d e e e f f c . f e f 
                . f f f f f f e e e e f . f e f 
                . f f f f e e e e e e e f f e f 
                f d d f d d f e f e e e e f f . 
                f d b f d b f e f e e e e f . . 
                f f f f f f f f f f f f e f . . 
                . . . . . . . . . f c d d f . . 
                . . . . . . . . . . f f f f . . 
                `)
        } else {
            Monkey.setImage(img`
                . . . . . . . f f f f f . . . . 
                . . . . . . f e e e e e f . . . 
                . . . . . f e e e d d d d f . . 
                . . . . . f e e d f d d f d c . 
                . . . . f f e e d f d d f d c . 
                . . . f d d e e d d d d e e d c 
                . . . c d b e e d d c d d d d c 
                f f . c d b e e e d d c c c c c 
                f e f . c f f e e e d d d d f . 
                f e f . f e e e e f f f f f f . 
                f e f f e e e e e e e f f f f . 
                . f f e e e e f e f d d f d d f 
                . . f e e e e f e f b d f b d f 
                . . f e f f f f f f f f f f f f 
                . . f d d c f . . . . . . . . . 
                . . f f f f . . . . . . . . . . 
                `)
        }
    } else {
    	
    }
})
forever(function () {
    if (!(TheGround.overlapsWith(Monkey))) {
        pause(50)
        while (!(TheGround.overlapsWith(Monkey))) {
            pause(5)
            THEY += 0.6
        }
        THEY = -0.1
    } else {
        if (LEFT) {
            Monkey.setImage(img`
                . . . . f f f f f . . . . . . . 
                . . . f e e e e e f . . . . . . 
                . . f d d d d e e e f . . . . . 
                . c d f d d f d e e f f . . . . 
                . c d f d d f d e e d d f . . . 
                c d e e d d d d e e b d c . . . 
                c d d d d c d d e e b d c . f f 
                c c c c c d d d e e f c . f e f 
                . f d d d d d e e f f . . f e f 
                . . f f f f f e e e e f . f e f 
                . . . . f e e e e e e e f f e f 
                . . . f e f f e f e e e e f f . 
                . . . f e f f e f e e e e f . . 
                . . . f d b f d b f f e f . . . 
                . . . f d d c d d b b d f . . . 
                . . . . f f f f f f f f f . . . 
                `)
        } else {
            Monkey.setImage(img`
                . . . . . . . f f f f f . . . . 
                . . . . . . f e e e e e f . . . 
                . . . . . f e e e d d d d f . . 
                . . . . f f e e d f d d f d c . 
                . . . f d d e e d f d d f d c . 
                . . . c d b e e d d d d e e d c 
                f f . c d b e e d d c d d d d c 
                f e f . c f e e d d d c c c c c 
                f e f . . f f e e d d d d d f . 
                f e f . f e e e e f f f f f . . 
                f e f f e e e e e e e f . . . . 
                . f f e e e e f e f f e f . . . 
                . . f e e e e f e f f e f . . . 
                . . . f e f f b d f b d f . . . 
                . . . f d b b d d c d d f . . . 
                . . . f f f f f f f f f . . . . 
                `)
        }
    }
})
forever(function () {
    if (Started) {
        pause(5000 - Scale)
        for (let index = 0; index < 4; index++) {
            projectile2 = sprites.createProjectileFromSide(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . 2 2 2 2 . . . 
                . . . . . . . 2 2 1 1 1 1 2 . . 
                . . . . 2 2 3 3 1 1 1 1 1 1 2 . 
                . . 3 3 3 3 1 1 1 1 1 1 1 1 2 . 
                . . 1 1 1 1 1 1 1 1 1 1 1 1 2 . 
                . . 3 3 2 2 3 1 1 1 1 1 1 1 2 . 
                . . . . . . 2 2 3 1 1 1 1 2 . . 
                . . . . . . . . . 2 2 2 2 . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, 80, 0)
            projectile2.setPosition(0, MonkeyY)
            pause(100 - Scale / 100)
        }
    }
})
forever(function () {
    if (Started) {
        info.changeScoreBy(1)
        if (Scale < 1000) {
            Scale += 1
        }
    }
})
forever(function () {
    Monkey.setStayInScreen(true)
})
forever(function () {
    MonkeyX = Monkey.x
    MonkeyY = Monkey.y
})
