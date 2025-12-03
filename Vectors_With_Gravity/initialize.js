var Canvas = document.getElementById("Canvas1");
var ctx = Canvas.getContext('2d');
var WIDTH = Canvas.width;
var HEIGHT = Canvas.height;

//var Red_Hex = '#FF4f3c';
//var Blue_Hex = '#3c82dd';

function x_to_px(x) {return 100*x + WIDTH/2;}
function y_to_px(y) {return -100*y + HEIGHT/2;}
function px_to_x(px) {return (px - WIDTH/2)/100;}
function px_to_y(px) {return -(px - HEIGHT/2)/100;}

var r = 2.5;
var theta = 1.0;
var xp = 0.0;
var yp = 0.0;
var xm = 0.0;
var ym = 0.0;

var PX = 0;
var PY = 0;
var MX = 0;
var MY = 0;
var mass = 5;

var ax = 0.0;
var ay = 0.0;

var Answer = document.getElementById("Answer");
Answer.innerHTML="";
var Feedback = document.getElementById("Feedback");
Feedback.innerHTML="";

var GuessX = document.getElementById("ax");
var GuessY = document.getElementById("ay");
var boolCorrect = false;