import { sayHello } from "./greeting.js";
import { add , subtract } from "./mathOperations.js";
import onlyExporter from "./defaultEporter.js"

sayHello()
console.log(add(5,7))
console.log(subtract(55,3))
onlyExporter()