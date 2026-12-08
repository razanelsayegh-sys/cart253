<h2>Final Reflective Journal</h2>
<!-- *Final project Journal* -->
<h4> 10 nov 2026 </h4>

<p> For the final project, I got inspired by the online games on the platform Friv, but also by the Chrome Dinosaur Game, particularly it’s endless-running mechanic. My goal is to create a single game that combines continuous running, jumping over obstacles and progressively increasing difficulty. The game takes place across city rooftops, where the player has to navigate between them. I want to gradually change the visual appearance of the environment as the player advances through the game.

I had difficulties understanding how to control the avatar's horizontal and vertical movements, especially when landing on building's of diffrent heights. Eventually, I understood which variables, I needed to use and came up with the idea of creating a condition for each building’s height. My main difficulty was finding an idea that was interesting enough to develop as a final project. In my opinion, I don't think it is interesting yet, but it's a good starting point. In this week's code I used Boolean variables to control the game state and the avatar's movement. For the Game Over animation, I usually would use a timer to display the message when time runs out. However, for this project, I programmed the message to appear when the avatar is outside of the canvas.

For the second week, I want to improve the avatar's landing and movement between buildings. I also want to make the avatar move forward only when the player presses the right arrow key, so when the key is released, the avatar stops moving. Additionally, I want to make the background gradually change after a certain amount of playing time. I also plan to add obstacles that the player must avoid. Another idea is to create a countinous scrolling loop for the buildings making the game feel more animated, complex and giving the impression that the avatar is constantly moving forward. Finally, I want to implement collision detection between the avatar and the obstacles, as well as a condition that ends the game if the avatar falls from the building. </p>
<img src="Image/fianle project journal1.png" >

<br>
<h4> 24 nov 2026 </h4>

<p> This week, I continued working on the avatar's movement, especially the jumping, landing and falling mechanics part as they weren't properly corrdinated. I also started adjusting the collision conditions to work with the moving buildings.

Last week, I created conditions based on each building's x-position and height. However, these conditions were programmed to check specific coordinates, which no longer worked once I started moving the buildings using an array and a loop. To fix this, I changed the collision conditions to use a loop that checks the current position of every building as it moves. I also encountered a problem where the windows wouldn't move along with their respective buildings. I eventually added the windows' positions to each building's object in the array and adjusted the building-drawing function to use those positions. This allowed the windos to move together with the buildings. Another thing I added a keyReleased() function so that the avatar would only run while the player presses the movement key, rather than continuing to move after the key was pressed. 

Through this process, I gained a better understanding of how arrays can store multiple objects with their own properties. I also became more comfortable with debbuging my code and understanding how diffrent functions interact with one another.

For this week, I still need to add the obstacles and make the backgorund scenery change after a certain amount of time. I'm also not sure if I will keep the key released function. When testing the game, I found that having to hold down the movement key to go forward made it much more challenging to control the avatar and to make it jump correctly. I think I will bring back the  inital movement system, where the avatar would automaticaly starts moving horizontaly after a single key press, as it makes the gameplay easier to control. </p>
<img src="Image/Finale projet.png" >


<br>
<h4> 3 dec 2026 </h4>

<p> This week, I continued working on my prototype, focusing mainly on improving the prototype's design and adjusting certain elements such as the obstacles. My goal is to make the game feel more complete and intresting to play by introducing more variety to the game.

One of the things that took a lot of time to make them work practically and feel like a part of the game rather than an element that doesn't contribute to the game were the obstacles. I wanted them to feel more integrated in the game instead of just appearing too high above the buildings. During adjustments I was focused on making their position more varied while keeping the game challenging and having the player react to it in different ways. I did that by making the obstacles update their horizontal and vertical position randomly when leaving the canvas to make them less predictable to the player. Then I added a collision detection function, so when the avatar hits the obstacle automatically, the game is over and the game over message appears and the avatar disappears.

I also had the idea to add an animation using the sin() function, like how I did to create a floating effect on the avatar. I applied a similar idea to the obstacles by changing the horizontal position, creating a slight horizontal movement to the obstacles.

Another important addition to the game was changing background scenery. I wanted the game to feel as if the player was moving through different environments instead of staying in the same city. I created three different backgrounds ( city, desert, and forest), where each has its own visual elements, such as the pyramid in the desert. Then to make the scenery change automatically, I added a timer using frameCount and a variable called sceneTime. Making them change after 10s each, then using a loop to make them come back again in the draw function. But I ran into a problem when the buildings didn't want to appear in the desert and forest scenery, so I tried calling the drawBuilding function in each of this scenery and it worked.

Another feature I worked on was increasing the difficulty over time. I wanted the game to become progressively harder, by increasing the speed after 15 seconds. To do this, I introduced variables for the level and a timer and used a conditional statement to check when the timer reaches the 15 seconds. Every 15 seconds while the avatar is running, the level increases and the building speed becomes faster by adding 0.5 to buildingSpeed.

Finally, I decided to keep the key Releassed function. After playing the game a lot, not having the automatic horizontal move of the avatar was easier to control and play. 

Overall, this period helped me bring several parts of my original idea together, such as the different environments, collision detection, and the increasing speed. I learned a lot of new things during this project like using the sin() function  and making the glow effect with the sun and moon.</p>
<img src="Image/Final project  pyramids.png" >
<img src="Image/glow code.png" >