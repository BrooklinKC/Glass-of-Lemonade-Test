/*
 * 👋 Hello! This is an ml5.js example made and shared with ❤️.
 * Learn more about the ml5.js project: https://ml5js.org/
 * ml5.js license and Code of Conduct: https://github.com/ml5js/ml5-next-gen/blob/main/LICENSE.md
 *
 * Modified: Glass follows hand position and tilts naturally with fingers.
 */

let handPose;
let video;
let hands = [];
let glassImg;

function preload() {
  handPose = ml5.handPose();
  glassImg = loadImage("Untitled_Artwork-1.png"); // ensure file is in the project folder
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  handPose.detectStart(video, gotHands);
}

function draw() {
  background(0);

  if (hands.length > 0) {
    let hand = hands[0]; 

    // wrist (0), index base (5), pinky base (17)
    let wrist = hand.keypoints[0];
    let indexBase = hand.keypoints[5];
    let pinkyBase = hand.keypoints[17];

    // hand tilt angle (line across knuckles)
    let angle = atan2(indexBase.y - pinkyBase.y, indexBase.x - pinkyBase.x);

    // correction: flip so it’s upright and matches finger tilt
    let correctedAngle = -angle + HALF_PI + PI;

    let glassW = 150; 
    let glassH = 150;

    push();
    translate(wrist.x, wrist.y);
    rotate(correctedAngle);
    imageMode(CENTER);
    image(glassImg, 0, 0, glassW, glassH);
    pop();
  }
}

function gotHands(results) {
  hands = results;
}
