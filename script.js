//! Create Screen

let mode = 'normal';

function updateScreen (data){
    const screen = document.getElementById("display-container");

    if (mode ==='normal'){
        screen.textContent = data.value ||0;
    } else if (mode === 'tips'){
        const subtotalToShow = Number(tipData.subtotal)||Number(currentValue)||0;
        screen.innerHTML = `
        <p>Subtotal: ${subtotalToShow.toFixed(2)}</p>
        <p>Tip: ${tipData.tip.toFixed(2)}</p>
        <hr>
        <p><strong>Total: ${tipData.total.toFixed(2)}</strong></p>`
    } else if (mode === "customTip"){
        const tipValue = customTipInput === ""?"...": customTipInput;
        screen.innerHTML=`
        <p> Ingresa [ ${tipValue} ]% y pulsa %`
    }
}
updateScreen({ value: "0" });



let currentValue = '';
let firstValue = null;
let operator = null;
let result = null;
let customTipInput = ""; 

function appendDigit(str, value){
    if(value === "."){
        if(str.includes("."))return str;
        if(str === "") return "0.";
        return str + ".";
} else if (value ==="0"){
    if(str ==="0") return str;
    return str + "0";
} else{
    if (str ==="0") return value;
    return str + value;
}
}
function handleButtonPress(value){
    if (mode === "customTip"){
        customTipInput = appendDigit(customTipInput, value);
        updateScreen({value: customTipInput}); 
        return;
    }
    currentValue = appendDigit (currentValue, value);
    updateScreen({value:currentValue});

    
}

function handleButtonClick(label){
    switch(label){
        case  "C": 
       
            tipData.subtotal=0;
            tipData.tip= 0;
            tipData.total = 0;
        
            currentValue = "";
            updateScreen({value: "0"});
            break;

        case "%":
            if (currentValue !== "" && firstValue !== null && operator) {
                // Calcula el porcentaje relativo al primer valor
                currentValue = percentage(currentValue, firstValue).toString();
                updateScreen({ value: currentValue });
            }
            break;
        case "÷":
        case "x":
        case "-":
        case "+":
            firstValue = currentValue;
            operator = label;
            currentValue="";
            break;

        case "=":
            switch(operator){
                case "÷":
                    result = division(firstValue, currentValue);
                    break;
                case "x":
                    result = multiply(firstValue, currentValue);
                    break;
                case "-":
                    result = subtract(firstValue, currentValue);
                    break;
                case "+": 
                    result = add(firstValue, currentValue);
                    break;
            }
            updateScreen({value : result});
                    currentValue = result.toString();
                    tipData.subtotal = Number(result) || 0;
                    firstValue = null;
                    operator = null;
        break;


        default:
            handleButtonPress(label);
    }
}

//Object to tip:
let tipData ={
    subtotal: 0,
    tip: 0,
    total: 0
}


function updateTipData (currentValue, tipPercentage){
    tipData.subtotal = currentValue ||0;
    tipData.tip = tipData.subtotal * Number(tipPercentage)||0;
    tipData.total = tipData.subtotal + tipData.tip;
}

//! Create buttons:
const buttons = [
    { label: "C", value:0, type: "operator", class:[ "btn-large",  "btn-mode"] },
    { label: "%", value:"%", type: "operator", class: ["btn-operator"] },
    { label: "÷", value:"÷", type: "operator", class: ["btn-operator"] },
    { label: "7", value:7, type: "number", class: ["btn-number"] },
    { label: "8", value:8, type: "number", class: ["btn-number"]}, 
    { label: "9", value:9, type: "number", class:[ "btn-number"]},
    { label: "x", value:"x", type: "operator", class: ["btn-operator"] },
    { label: "4", value:4, type: "number", class: ["btn-number"]},
    { label: "5", value:5, type: "number", class: ["btn-number"]},
    { label: "6", value:6, type: "number", class: ["btn-number"]},
    { label: "-", value:"-", type: "operator", class: ["btn-operator"]},
    { label: "1", value:1, type: "number", class: ["btn-number"]},
    { label: "2", value:2, type: "number", class: ["btn-number"]},
    { label: "3", value:3, type: "number", class: ["btn-number"]},
    { label: "+", value:"+", type: "operator", class: ["btn-operator"]},
    { label: "0", value:0, type: "number", class:[ "btn-large",  "btn-number"]},
    { label: ".", value:".", type: "number", class: ["btn-number"]},
    { label: "=", value:"=", type: "number", class: ["btn-operator"] },
]
function createKeyboard(buttons){
    const keyboard= document.getElementById("keyboard-container");
    
    buttons.forEach((button)=>{
        const btn = document.createElement("button");
        btn.textContent = button.label;
        if(button.class){
            btn.classList.add(...button.class);
        }
        btn.addEventListener("click", ()=> handleButtonClick(button.label));
        keyboard.appendChild(btn);
    });
}
createKeyboard(buttons);

//Math Operations
const add = (firstValue, currentValue) => Number(firstValue) + Number(currentValue);
const subtract = (firstValue, currentValue)=>Number(firstValue) - Number(currentValue);
const multiply = (firstValue, currentValue)=>Number(firstValue)* Number(currentValue);
const division = (firstValue, currentValue)=>{
    if (Number (currentValue)=== 0){
        return 'No se puede dividir por 0';
    } else{
    return Number(firstValue) / Number(currentValue);
    }
}
const percentage = (firstValue, currentValue)=>Number(firstValue) * Number(currentValue)/100;

//! Create buttons to tips.
const buttonsTips =[
    { label: "💸 TIPS", type: "mode", class: ["btn-large", "btn-mode"] },
    { label: "5%", type: "percentage" , value: 5, class: ["btn-tip"]},
    { label: "10%", type: "percentage", value: 10, class: ["btn-tip"]},
    { label: "15%", type: "percentage", value: 15, class: ["btn-tip"]},
    { label: "%", type: "percentage", value: null , class: ["btn-tip"]},
]
function getTipFromLabel(label){
    return Number(label.replace("%", ""))/100;
}
function handleButtonTipsClick(label){
    switch(label){
        case "💸 TIPS":
            if (mode ==="tips"){
                currentValue = tipData.total.toString();
                tipData.subtotal = tipData.total;
                tipData.tip = 0;
                tipData.total = 0;
                mode = "normal";
                updateScreen({value:currentValue});
            } else{
                tipData.subtotal= Number(currentValue)||0;
                tipData.tip= 0;
                tipData.total = 0;
                mode= "tips";
                updateScreen({value: currentValue});
            }
            break;

        case "%":
            if(mode !== "customTip"){
                // Entrar en modo customTip
                mode = "customTip";
                customTipInput = ""; // resetea input
                updateScreen({value: currentValue});
            } else {
                // Confirmar porcentaje y volver a tips
                const tipPercentage = Number(customTipInput)/100 || 0;
                updateTipData(Number(currentValue), tipPercentage);
                customTipInput = "";
                mode = "tips";
                updateScreen({value: currentValue});
            }
            break;
        
        default: 
            const tipPercentage = getTipFromLabel(label);
            updateTipData(Number(currentValue), tipPercentage);
            updateScreen({value: currentValue});
    }
        
}

function createKeyboardTips (buttonsTips){
    const keyboardTips = document.getElementById("tips-container");

    buttonsTips.forEach((buttonTip)=>{
        const btnTip = document.createElement("button");
        btnTip.textContent = buttonTip.label;
        if(buttonTip.class){
            btnTip.classList.add(...buttonTip.class);
        }
        btnTip.addEventListener("click", ()=>handleButtonTipsClick(buttonTip.label));
        keyboardTips.appendChild(btnTip);
    })
}
createKeyboardTips(buttonsTips); 

function setupThemeToggle(){
    const controls = document.getElementById("theme-toggle");
    if(!controls) return;

    //create button
    const themeModeBtn = document.createElement("button");
    themeModeBtn.setAttribute("aria-label", "Change themes");
    themeModeBtn.id = "theme-toggle-btn";
    themeModeBtn.title = "Themes";

    const themes= ["green", "yellow", "pink"]
    let currentTheme = -1;

    controls.appendChild(themeModeBtn);
    themeModeBtn.innerHTML= '<i class="fa-solid fa-paint-brush"></i> Click me';
    themeModeBtn.addEventListener("click", () =>{
        currentTheme++

        if(currentTheme>=themes.length){
            currentTheme=-1;
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme",  themes[currentTheme]);
        }
    })
}
setupThemeToggle();