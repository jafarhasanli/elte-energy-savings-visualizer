// Due to skyrocketing energy prices, it is particularly important for organizations with large buildings (such as ELTE) to save energy wherever it's possible.
//  This is most easily achieved by keeping the temperature low. Help the University save 25% of the bill by adjusting the temperature of each building.
//  The temperatures can be adjusted between 5 and 22 degrees Celsius using sliders. Last year's energy consumption of the buildings are given in the 
// data-consumption attribute of the input fields.

//     a. (2 pts) Calculate last year's total energy consumption (M) and output it to the console. For this,
//  select all input fields, read the value of data-consumption attribute of each input as a number and calculate the sum.
//     b. (2 pts) Calculate the current consumption (ci) for each input and log the values to the console. 
// Read the current value (value) of the input, divide it by the maximum value (max attribute of the input) and multiply it by data-consumption. 
// (ci=(value/max)*consumption) Note: the value of ci matches the value of data-consumption when the page loads since every slider is set to its maximum value.
//     c. (2 pts) Every input has a corresponding label element on chart under the form. 
// The label's for attribute matches the id attribute of the input it belongs to. 
// Set the label element's width style property to ci / M * 100 percent (%) for each input field (e.g. '65%').
//     d. (2 pts) Refresh the chart when the value of any input field is changed (event type: input).
//  (Perform the previous three subtasks again.) Technical help: it is sufficient to listen for input events at the level of the form and recalculate the values.



const form = document.querySelector("form");
const divContainer = document.querySelector(".container");

const inputs = document.querySelectorAll("input[type='range']");
const labels = divContainer.querySelectorAll("label");

calculateAll();

form.addEventListener("input", calculateAll);

function calculateAll() {
    // a. Calculate last year's total energy consumption (M)
    let M = 0;

    inputs.forEach(input => {
        M += parseFloat(input.dataset.consumption);
    });

    console.log("M =", M);

    // b. Calculate current consumption (ci) for each input
    inputs.forEach(input => {
        const value = parseFloat(input.value);
        const max = parseFloat(input.max);
        const consumption = parseFloat(input.dataset.consumption);

        const ci = (value / max) * consumption;

        console.log(input.id, "ci =", ci);

        // c. Set label width = ci / M * 100 %
        const label = divContainer.querySelector(`label[for='${input.id}']`);
        if(label) {
            label.style.width = (ci / M * 100) + "%";
        }
    });
}
