"use strict";
//callback functions
function processproduct(name, action) {
    console.log(name);
    action();
}
processproduct("Tea", function () {
    console.log("Processed");
});
