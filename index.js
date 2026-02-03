let outputscreen=document.getElementById("output-screen")
function display(num){
    outputscreen.value+=num
}
function calculate(){
    let expression=outputscreen.value
    outputscreen.value=eval(expression)
}
function clr(){
    outputscreen.value="";
}
function del(){
    outputscreen.value=outputscreen.value.slice(0,-1)
}
function sine(func) {

outputscreen.value = eval(Math.sin(outputscreen.value));
}
function cosi(func) {

outputscreen.value = eval(Math.cos(outputscreen.value));
}
function tane(func) {

outputscreen.value = eval(Math.tan(outputscreen.value));
}
function fact(){
    var i, num, f;
    f=1;
    num=outputscreen.value;
    for(i=1;i<=num;i++)
    {
        f=f*i;
    }
    i=i-1;
    outputscreen.value=f;

}
function squareroot(func) {

outputscreen.value = eval(Math.sqrt(outputscreen.value));
}
function cuberoot(func) {

outputscreen.value = eval(Math.cbrt(outputscreen.value));
}
function square(func) {

outputscreen.value = eval(outputscreen.value*outputscreen.value);
}
function cube(func) {

outputscreen.value = eval(outputscreen.value*outputscreen.value*outputscreen.value);
}
function log(func) {

outputscreen.value = eval(Math.log(outputscreen.value));
}