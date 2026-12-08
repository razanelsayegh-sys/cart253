/**
 * Jump throught the buildings
 * Razan Elsaygh
 * 
 * It's a game of a character that runs continuously on top of the 
 * city buildings. The game would change asthetics as long as the players is still in the game
 * and harder.
 */

"use strict";

/**
 * Coordinates of the avatar
 */

let avatar = {
    x: 110,
    y: 310,
    size: 30,
    color: 'rgb(168, 251, 3)',

    //MOUVEMENT VARIABLES
    velocityY: 0,

    //run variables
    run: false,
    Speed: 2.5,

    //jumping variables
    jump: false,
    gravity: 0.6,
    jumpForce: - 12,

    onGround: true,

};

/**Variable for Game Over message */
let gameOver = false;

//Variable for the building movements 
let buildingSpeed = 3.5

//Variable for the levels 
let level = 1;

//Timer to increase the speed every 15 seconds
let levelTimer = 0;
let levelTime = 60 * 15;  //framecount is 60 frames per sec, so I want every 15 sec the speed gets faster


/**Buildings array */
let buildings = [

    //Building 1
    { x: 10, y: 330, w: 140, h: 300, Wd: [{ x: 20, y: 20 }, { x: 90, y: 70 }] },
    //Building 2
    { x: 250, y: 390, w: 135, h: 370, Wd: [{ x: 30, y: 30 }, { x: 80, y: 60 }] },
    //Building 3 
    { x: 480, y: 330, w: 170, h: 350, Wd: [{ x: 25, y: 20 }, { x: 120, y: 100 }] },
    //Building 4
    { x: 720, y: 290, w: 150, h: 350, Wd: [{ x: 20, y: 30 }, { x: 100, y: 80 }, { x: 60, y: 140 }] },
    //Building 5
    { x: 920, y: 330, w: 160, h: 350, Wd: [{ x: 20, y: 40 }, { x: 70, y: 80 }] }
];

//Variables for changements of scenery
//The current scenery
let scene = 0;

//Timer variable to change the scenery every 10 seconds
let sceneTime = 60 * 10;

//Glow effect variables for the sun
let x, y;
let glowColor;
let glowColor2;

//Variable to make the instruction appear when needed
let gameStarted = false;



//Obstacle variables
let obstacle = {
    x: 1200,
    y: 290,

    // position of the second Blue obstcale
    X: 1550,
    Y: 220,


    width: 25,
    height: 30,
    color: '#fd029d'
};




/**
 * Creating the canvas 
 */
function setup() {
    createCanvas(1000, 600);

    //set frameRate to 60 farmes per second
    //it asks the sketch to run at about 60 frames per seconds
    frameRate(60);

    //Glowing effect for the sun
    x = 890;
    y = 100;
    glowColor = color(255, 245, 55);
    glowColor2 = color(0, 0, 214);

}


/**
 * Calling the functions in draw
 */

function draw() {


    //Timer condition to change to the next xcenery after 10 sec
    if (frameCount % sceneTime === 0) {
        scene++;

        //Return to the first scenery after the third one
        if (scene > 2) {
            scene = 0;
        }
    }

    //Draw the current scenery
    if (scene === 0) {

        //City buildings(in order)
        drawCity();
        drawBuildings();


    }

    else if (scene === 1) {

        //Background desert
        drawDesert();
    }

    else if (scene === 2) {

        //Background forest
        drawForest();
    }


    //Drawing the movement of the Buildings and obstacles
    moveBuildings();
    moveObstacles();

    drawObstacle();

    //Avatar + Game Over condition to activate

    if (!gameOver) {//if the game isn't over make the avatar move 

        //show instructions before the game starts
        if (!gameStarted) {
            drawInstructions();
        }

        moveAvatar();
        checkCollision();
        checkGameOver();
        drawAvatar();

    }
    else {
        drawGameOver();
    }

    //Level progression of speed
    if (!gameOver && avatar.run) {


        //count the time while the avatar is running
        levelTimer++;

        //Increase the levvel after 15 seconds
        if (levelTimer >= levelTime) {
            level++;

            //Increase the speed
            buildingSpeed += 0.5;

            //Reset the timer for the next level
            levelTimer = 0;
        }
    }


}


/**
 * Draw the skyline of the city outside the window
 */
function drawCity() {

    //Drawing the background of the canvas 
    background("darkblue");

    // Draw the city buildings(tall height)
    push();
    noStroke();
    fill('#462e2e');
    rect(170, 410, 90, 190);
    rect(440, 430, 100, 170);
    rect(670, 420, 90, 180);
    rect(870, 445, 105, 155);
    pop();

    // Draw the city buildings(short height)
    push();
    noStroke();
    fill('#372020');
    rect(100, 500, 120, 100);
    rect(380, 450, 80, 160);
    rect(620, 500, 90, 100);
    pop();

    //Drawing the moon light
    push();
    fill('#fffdfd');
    noStroke();
    ellipse(x, y, 60, 60);
    //To create the glowing effect, draw semi-transparent shapes multiple times
    for (let i = 0; i < 10; i++) {
        let alpha = map(i, 5, 10, 15, 0); // Decrease opacity gradually
        fill(red(glowColor2), green(glowColor2), blue(glowColor2), alpha);
        ellipse(x, y, 100 + i * 10, 100 + i * 10);
    }
    pop();

    // Draw the moon
    push();
    fill('#fffdfdbb');
    noStroke();
    ellipse(x, y, 60, 60);
    pop();

    //Drawing moon parts
    push();
    fill('#d7cece9a');
    noStroke();
    ellipse(x, y, 10, 10);
    ellipse(875, 100, 20, 20);
    ellipse(900, 90, 15, 15);
    ellipse(900, 120, 10, 10);
    pop();


    // Draw the stars
    push();
    fill('white');
    noStroke();
    ellipse(100, 100, 5, 5);
    ellipse(200, 150, 5, 5);
    ellipse(300, 80, 5, 5);
    ellipse(400, 130, 5, 5);
    ellipse(550, 90, 5, 5);
    ellipse(600, 150, 5, 5);
    ellipse(700, 100, 5, 5);
    pop();

    //calling the buildings function
    drawBuildings();

}


/**
 * Drawing the desert background
 */
function drawDesert() {

    //Drawing the background 
    push();
    background('#4badd4');
    pop();

    //draw the sand
    push();
    noStroke();
    fill('#eecc9a');
    ellipse(550, 550, 1250, 260);
    pop();

    //Pyramid in the back
    push();
    stroke('#6e5c42');
    fill('#e8b66d');
    triangle(900, 200, 700, 500, 1050, 450);
    triangle(900, 200, 800, 500, 1050, 450);
    pop();

    //Drawing the Pyramids front 
    push();
    stroke('#6e5c42');
    fill('#e8b66d');
    triangle(730, 200, 1000, 600, 400, 600);

    //pyramid side right
    triangle(730, 200, 1000, 500, 1000, 1600);
    pop();


    //Drawing the sun
    //Sun
    push();
    noStroke();
    fill('glowColor');
    circle(x, y, 60);

    //To create the glowing effect, draw semi-transparent shapes multiple times
    for (let i = 0; i < 10; i++) {
        let alpha = map(i, 5, 10, 15, 0); // Decrease opacity gradually
        fill(red(glowColor), green(glowColor), blue(glowColor), alpha);
        ellipse(x, y, 100 + i * 10, 100 + i * 10);
    }

    pop();

    //calling the buildings function 
    drawBuildings();

}



/**
 * Drawing the third background the forest 
 */

function drawForest() {


    //background color
    push();
    background('#69b1e1');
    pop();

    //Drawing the sun
    push();
    fill('glowColor');
    noStroke();
    ellipse(x, y, 60, 60);

    //To create the glowing effect, draw semi-transparent shapes multiple times
    for (let i = 0; i < 10; i++) {
        let alpha = map(i, 5, 10, 15, 0); // Decrease opacity gradually
        fill(red(glowColor), green(glowColor), blue(glowColor), alpha);
        ellipse(x, y, 100 + i * 10, 100 + i * 10);
    }

    pop();

    //drawing the dark colored trees
    push();
    noStroke();
    fill('#197417');
    triangle(850, 200, 950, 600, 750, 600);
    triangle(550, 150, 450, 600, 650, 600);
    triangle(250, 200, 150, 600, 350, 600);
    pop();

    //drawing the washed color trees
    push();
    noStroke();
    fill('#3da63b');
    triangle(730, 200, 850, 600, 600, 600);
    triangle(350, 200, 250, 600, 450, 600);
    triangle(50, 190, -50, 600, 150, 600);
    pop();

    //drawing the vibrant color trees
    push();
    noStroke();
    fill('#33b831');
    triangle(950, 200, 1050, 600, 850, 600);
    triangle(450, 200, 350, 600, 550, 600);
    triangle(650, 170, 550, 600, 750, 600);
    triangle(150, 200, 50, 600, 250, 600);
    pop();

    //calling the buildings function
    drawBuildings();

}

/**
 * Drawing the buildings function
 */
function drawBuildings() {
    // Draw the city buildings(medium height) 
    //Using loop/Arrays
    push();
    noStroke();

    //Repeats this for every building that is stored in the array variable
    for (let building of buildings) {

        //Drawing the building
        fill('#cea159');
        rect(building.x, building.y, building.w, building.h);

        //Drawing the windows
        fill('#fae96d');
        for (let window of building.Wd) {
            rect(building.x + window.x, building.y + window.y, 30, 30);
        }
    }

    pop();
}


/**
 * Moving the buildings(loop)
 */
function moveBuildings() {

    //Moving the buildings to the left
    if (avatar.run) {
        for (let building of buildings) {
            building.x -= buildingSpeed;
        }
    }

    //Checking if the building has left the canvas
    for (let building of buildings) {
        if (building.x + building.w < 0) {
            let rightEdge = 0;

            //Finding the last building on the right
            for (let otherBuilding of buildings) {
                if (otherBuilding.x + otherBuilding.w > rightEdge) {
                    rightEdge = otherBuilding.x + otherBuilding.w;
                }
            }

            //Moving the building to the right
            building.x = rightEdge + 70;
        }
    }

}



/**
 * drawing the avatar
 */
function drawAvatar() {

    push();
    noStroke();
    fill(avatar.color);

    //Using sin to add a foalt effect to my avatar
    let floatOffset = sin(frameCount * 0.05) * 3;

    //Called the variable in the ellipse and added it to the y position of the avatar
    //to makethe foalt effect move vertically
    ellipse(avatar.x, avatar.y + floatOffset, avatar.size, avatar.size);
    pop();
}


/**
 * Moving the avatar
 */

function moveAvatar() {

    //Running movement to check if the avatar is Jumping and on the building roof 
    //using a loop
    if (avatar.onGround && !avatar.jump) {

        //Variable roof building
        let onRoof = false;

        for (let building of buildings) {

            if (avatar.y === building.y - avatar.size / 2 &&
                //building.x adjusts the building position according to the buildings movement
                avatar.x + avatar.size / 2 > building.x &&
                avatar.x - avatar.size / 2 < building.x + building.w) {
                onRoof = true;
            }
        }

        //Checks if the avatar is no longer in the building then the avatar falls
        if (!onRoof) {
            avatar.onGround = false;
        }
    }

    //to know the Avatar's previous position before it moved 
    let previousBottom = avatar.y + avatar.size / 2

    //Apply gravity and move the avatar
    avatar.velocityY += avatar.gravity;
    avatar.y += avatar.velocityY;

    //Varaible for the bottom of the canvas
    let currentBottom = avatar.y + avatar.size / 2;

    //Checking if the avatar is falling
    for (let building of buildings) {
        if (avatar.x + avatar.size / 2 > building.x &&
            avatar.x - avatar.size / 2 < building.x + building.w &&
            previousBottom <= building.y &&
            currentBottom >= building.y) {

            avatar.y = building.y - avatar.size / 2;
            avatar.velocityY = 0;
            avatar.jump = false;
            avatar.onGround = true;

        }

    }

}

/**
 * Drawing the obstacles
 */
function drawObstacle() {

    //Small obstacles that mpves horizontaly
    push();
    noStroke();
    fill(obstacle.color);

    //Using sin to add a foalt effect to the obstacles
    let floatOffset = sin(frameCount * 0.07) * 2;

    //Cordinates of the obstacle
    rect(obstacle.x + floatOffset, obstacle.y, obstacle.width, obstacle.height);

    pop();

    //thiner obstacles
    push();
    noStroke();
    fill('#0f48f4');
    //Using sin to add a foalt effect to the obstacles
    let floatOffset2 = sin(frameCount * 0.02) * 60;

    rect(obstacle.X + floatOffset2, obstacle.Y, 60, 10);

    pop();
}

/**
 * Moving the obstacle
 */

function moveObstacles() {

    //Condition to make the obstacles move
    if (avatar.run) {
        obstacle.x -= buildingSpeed;//pink obstacle
        obstacle.X -= buildingSpeed;//blue obstacle
    }

    //pink obstacle
    //Moving the obstacles back to the right after it leaves the canvas
    if (obstacle.x + obstacle.width < 0) {

        //Place the obstacle at the buildings's roof height or up to 20 pixels higher
        obstacle.y = 290 - obstacle.height - random(0, 15);

        //Place the obstacle to the right of the canvas
        obstacle.x = width + random(100, 500);
    }

    //blue obstacle
    if (obstacle.X + 60 < 0) {

        //Place the obstacle at the buildings's roof height or up to 20 pixels higher
        obstacle.Y = 290 - random(15, 60);

        //Place the obstacle to the right of the canvas
        obstacle.X = width + random(100, 500);
    }


}

/**
 * checking if the avatar hits the obstacles
 */
function checkCollision() {

    //Calculate the horizontal movement of the obstacles
    let floatOffset = sin(frameCount * 0.07) * 2;
    let floatOffset2 = sin(frameCount * 0.02) * 60;

    //Horizontal positions of both obstacles to be avle to call them in their conditions
    let obstacleX = obstacle.x + floatOffset;//Pink obstacle
    let obstacleX2 = obstacle.X + floatOffset2;//Blue obstacle

    //Condition for each obstacle (PINK)
    if (avatar.x + avatar.size / 2 > obstacleX &&
        avatar.x - avatar.size / 2 < obstacleX + obstacle.width &&
        avatar.y + avatar.size / 2 > obstacle.y &&
        avatar.y - avatar.size / 2 < obstacle.y + obstacle.height) {

        //to make the gameover message appear
        gameOver = true;

    }

    //Condition for each obstacle(BLUE)
    if (avatar.x + avatar.size / 2 > obstacleX2 &&
        avatar.x - avatar.size / 2 < obstacleX2 + 60 &&
        avatar.y + avatar.size / 2 > obstacle.Y &&
        avatar.y - avatar.size / 2 < obstacle.Y + 20) {

        //to make the game over message appear
        gameOver = true;

    }
}


/**
 * Key function to make the avatar controled by the player
 * Handel Keypress:
 * right arrow = RIGHT_ARROW (to go forward)
 * up arraow = UP_ARROW (to jump)
 */
function keyPressed() {
    if (keyCode === RIGHT_ARROW) {
        avatar.run = true;
        
        //To make the instruction disappear when started
        gameStarted = true;
    }

    else if (keyCode === UP_ARROW && !avatar.jump) {
        avatar.jump = true;
        avatar.onGround = false;
        avatar.velocityY = avatar.jumpForce;
    }
}


/**
 * To stop the avatar from running without pressing the key
 */
function keyReleased() {
    avatar.run = false;

}


/**
 * Function to check the game canvas end 
 */

function checkGameOver() {
    if (avatar.x > width + avatar.size / 2) {

        gameOver = true;
    }

    //Checking if the avatar falls below the canvas
    else if (avatar.y - avatar.size / 2 > height) {

        gameOver = true;
    }
}


/**Game oover function to display the message */
function drawGameOver() {


    push();

    //Transparent background
    noStroke();
    fill(0, 0, 0, 170);
    rect(0, 0, width, height);

    //the text variables
    fill("#80ff00");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(80);
    text("Game Over", width / 2, height / 2);

    pop();
}


/**Instruction message to know how to play the game */

function drawInstructions() {
    push();

    //Transparent background
    noStroke();
    fill(0, 0, 0, 190);
    rect(0, 0, width, height);

    fill("#80ff00");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(80);

    text("TO PLAY", width / 2, 200);

    textSize(16);
    text("RIGHT ARROW: Move forward", width / 2, 290);
    text("UP ARROW: Jump", width / 2, 320);

    textSize(40);
    text("To Start!", width / 2, 400);
    textSize(16);
    text("Press RIGHT ARROW", width / 2, 450);
    pop();
}