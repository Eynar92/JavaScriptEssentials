function numericalAnalysis(num) {
    if (num === Infinity || num === -Infinity) {
        return `Infinity, Sign: ${num > 0 ? "Positive" : "Negative"}`;
    }

    if (Number.isNaN(num)) {
        return "NaN, Sign: Not applicable";
    }

    let type = Number.isInteger(num) ? "Integer" : "Decimal";
    let sign = num > 0 ? "Positive" : num < 0 ? "Negative" : "Zero";

    return `${type} number, Sign: ${sign}`;
}

function processDataInput(value) {
    if (value === "true") value = true;
    if (value === "false") value = false;
    if (value === "NaN") value = NaN;
    if (value === "Infinity") value = Infinity;
    if (value === "-Infinity") value = -Infinity;

    const dataType = typeof value;

    if (dataType === "boolean") {
        return `It is a Boolean: ${value}`;
    }

    if (dataType === "number") {
        return numericalAnalysis(value);
    }

    if (dataType === "string") {
        let convertedValue = Number(value);

        if (value.trim() !== "" && !Number.isNaN(convertedValue)) {
            return `Value can be converted: ${numericalAnalysis(convertedValue)}`;
        } else {
            return `${value} is a string`;
        }
    }

    return "Error: Data type not supported";
}

function processLongString(longString) {
    let tokens = longString.split(" ");

    let countBooleans = 0;
    let countNumbers = 0;
    let countStrings = 0;
    let countNaN = 0;
    let countInfinity = 0;
    
    for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];

        if (token.trim() === "") continue;

        let result = processDataInput(token);

        console.log(`Token [${i + 1}]: "${token}" -> ${result}`);

        if (result.includes("Boolean")) {
            countBooleans++;
        } else if (result.includes("NaN")) {
            countNaN++;
        } else if (result.includes("Infinity")) {
            countInfinity++;
        } else if (result.includes("number") || result.includes("converted")) {
            countNumbers++;
        } else if (result.includes("string")) {
            countStrings++;
        }
    }

    console.log("\n-------------------------");
    console.log("Tokens Summary:");
    console.log("-------------------------");
    console.log(`Booleans: ${countBooleans}`);
    console.log(`Numbers (Integer/Decimal): ${countNumbers}`);
    console.log(`Strings: ${countStrings}`);
    console.log(`NaNs: ${countNaN}`);
    console.log(`Infinities: ${countInfinity}`);
    console.log("-------------------------");
}

console.log("-------------------------");
let value1 = -15;
console.log("Input:", value1);
console.log("Analysis:", processDataInput(value1));
console.log("");

let value2 = "85.6";
console.log("Input:", value2);
console.log("Analysis:", processDataInput(value2));
console.log("");

let value3 = "Hello World";
console.log("Input:", value3);
console.log("Analysis:", processDataInput(value3));
console.log("");

let value4 = false;
console.log("Input:", value4);
console.log("Analysis:", processDataInput(value4));
console.log("");

let value5 = null;
console.log("Input:", value5);
console.log("Analysis:", processDataInput(value5));
console.log("");

let value6 = NaN;
console.log("Input:", value6);
console.log("Analysis:", processDataInput(value6));
console.log("");

let value7 = 10 / 0;
console.log("Input:", value7);
console.log("Analysis:", processDataInput(value7));
console.log("");

let value8 = "-15 85.6 Hello false NaN Infinity true Mundo";
processLongString(value8);

let value9 = "The international auction at Hall 4 opened at 0930 AM featuring a rare tech artifact with a starting bid of $1500, and within just 12 minutes, 3 aggressive bidders from 2 different countries drove the price up by 45.8% to finally close the deal at an incredible $2187.50. The automated database system immediately processed the transaction, setting the payment cleared status to true in 0.005 seconds and marking the shipping waiver to false because the item weighed over 10.5 kilograms. A secondary verification system checked if the buyer was an overseas collector, which returned a value of true, automatically triggering a 1.5% international handling fee alongside 8 standard domestic surcharges. Ultimately, after deducting the 0.25 entry tax and 6 separate bank processing costs, the auction house walked away with a clean net profit of $328.25 from that single hectic session.";
processLongString(value9);

console.log("-------------------------");