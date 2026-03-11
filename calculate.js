const QUERY = window.location.search;   
const PARAMS = new URLSearchParams(QUERY);

function processData(){

    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText = `You paid ${money} pesos`;

    let chips = PARAMS.get("chips");
    document.getElementById("chips").innerText = `The amount of Piatos you bought is ${chips}`;

    let soda = PARAMS.get("soda");
    document.getElementById("soda").innerText = `The amount of Pepsi you bought is ${soda}`;

    let sodaPrice = 20;
    let chipsPrice = 15;

    let total = (sodaPrice*soda) + (chipsPrice*chips);

    document.getElementById("total").innerText = `Your total is ${total} pesos`;

    let change = money - total;

    if (change < 0){
        change = Math.abs(change);

        document.getElementById("change").innerText = `You're short by ${change} pesos`;
    }

    else if (change => 0){
        document.getElementById("change").innerText = `Your change is ${change} pesos`;
    }

}