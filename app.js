/*-------------------------------- Constants --------------------------------*/

const AllNumberElements = document.querySelectorAll(".number")
const AllOperatorElements = document.querySelectorAll(".operator")
const Display = document.querySelector(".display")
const Equal = document.querySelector(".equals")

/*-------------------------------- Variables --------------------------------*/

let firstnumber = null
let secondnumber = null
let calcOperator = null
let combined = null
let OperatorAdded = false
let results = 0

/*-------------------------------- Functions --------------------------------*/

function numberPressed (number){
    Display.style.color = "white"
    Display.style.fontSize = "25px"     
    // console.log("The number pressed was " + number)
    if (OperatorAdded === false){
        if (firstnumber === null){
            firstnumber = String(number)
            // console.log(firstnumber)
            Display.textContent = firstnumber
        }
        else {
            if (calcOperator === null){
                firstnumber += String(number)
                // console.log(firstnumber)
                Display.textContent = firstnumber
            }
        }
    }
    else {
        if (secondnumber === null){
            secondnumber = String(number)
            // console.log(secondnumber)
            Display.textContent = combined+" "+secondnumber
        }
        else {
            secondnumber += String(number)
            // console.log(secondnumber)
            Display.textContent = combined+" "+secondnumber
        }
    }
}

function OperatorPressed (Operator){
    if (Operator === "C"){
        firstnumber = null
        secondnumber = null
        calcOperator = null
        combined = null
        OperatorAdded = false
        Display.textContent = ""
    }
    // console.log(Operator)
    if (firstnumber !== null){
        if (calcOperator === null){
            if (Operator !== "C"){
                calcOperator = Operator
                OperatorAdded = true
                combined = (firstnumber+" "+Operator)
                Display.textContent = combined
                // console.log (combined)
            }
            else {
                firstnumber = null
                secondnumber = null
                calcOperator = null
                combined = null
                OperatorAdded = false
                Display.textContent = ""
            }
        }
    }
    else if (firstnumber !== null && Operator !== "C"){
        console.log("Error: NO FIRSTNUMBER")
    }
}

function DoEqualMagic () {
    if (firstnumber !== null && secondnumber !== null){
        firstnumber = Number(firstnumber)
        secondnumber = Number(secondnumber)
        
        if(calcOperator === "+"){
            results = (firstnumber+secondnumber)
            Display.textContent = results
            firstnumber = null
            secondnumber = null
            calcOperator = null
            combined = null
            OperatorAdded = false
        }
        else if (calcOperator ==="-"){
            results = (firstnumber-secondnumber)
            Display.textContent = results
            firstnumber = null
            secondnumber = null
            calcOperator = null
            combined = null
            OperatorAdded = false
        }
        else if(calcOperator ==="*"){
            results = (firstnumber*secondnumber)
            Display.textContent = results
            firstnumber = null
            secondnumber = null
            calcOperator = null
            combined = null
            OperatorAdded = false
        }
        else if(calcOperator ==="/"){
            if (secondnumber !== 0){
            results = (firstnumber/secondnumber)
            Display.textContent = results
            firstnumber = null
            secondnumber = null
            calcOperator = null
            combined = null
            OperatorAdded = false
        }
        else{
            Display.textContent = "CANNOT DIVIDE BY ZERO"
            Display.style.fontSize = "19px"
            Display.style.color = "red"
            console.log("CANNOT DIVIDE BY ZERO")
            firstnumber = null
            secondnumber = null
            calcOperator = null
            combined = null
            OperatorAdded = false
            }
        }
    }
    else {
        // console.log("Error")
        Display.textContent = "Error"
        Display.style.color = "red"
        firstnumber = null
        secondnumber = null
        calcOperator = null
        combined = null
        OperatorAdded = false
    }
}


/*----------------------------- Event Listeners -----------------------------*/

for (const NumberElement of AllNumberElements){
    const TheNumber = NumberElement.textContent
    // console.log(TheNumber)
    NumberElement.addEventListener('click',() => {numberPressed(TheNumber)})
}

for (const OperatorElement of AllOperatorElements){
    const TheOperator = OperatorElement.textContent
    // console.log(TheOperator)
    OperatorElement.addEventListener('click',() => {OperatorPressed(TheOperator)})
}

Equal.addEventListener('click',DoEqualMagic)
