function add (a, b) {
    return +a + +b;
};

function subtract (a, b) {
    return +a - +b;
};

function multiply (a, b) {
    return +a * +b;
};

function divide (a, b) {
    return +a / +b;
};

function clear () {
    display.textContent = "";
    content = [];
};

function operate () {
    let joined = content.join("");
    if (joined.includes("a")) {
        let split = joined.split("a");
        return add(split[0], split[1]);
    } else if (joined.includes("b")) {
        let split = joined.split("b");
        return subtract(split[0], split[1]);
    } else if (joined.includes("c")) {
        let split = joined.split("c");
        return multiply(split[0], split[1]);
    } else if (joined.includes("d")) {
        let split = joined.split("d");
        if (Number(split[1]) === 0) {
            setTimeout (clear, 2000);
            return "error!";
        };
        return Number(divide(split[0], split[1]).toFixed(3));
    };
    return joined;
};
// 연산자 함수




const display = document.querySelector("#display");
const buttons = document.querySelector("#button");
const string = ["a", "b", "c", "d"];
let content = [];

function handleOperator (char, code) {
    if (content.length === 0) return;

    if (string.includes(content[content.length - 1])) {
        content[content.length - 1] = code;
        display.textContent = display.textContent.slice(0, -3) + ` ${char} `;
    } else if (content.some(elem => string.includes(elem))) {
        let x = operate();
        display.textContent = x + ` ${char} `;
        content = [x, code];
    } else {
        content.push(code);
        display.textContent = display.textContent + ` ${char} `;
    };
};


buttons.addEventListener('click', (e) => {
    if(e.target.matches("button#clear")) {
        display.textContent = "";
        content = [];
    } else if (e.target.matches("button#one")) {
        content.push(1);
        display.textContent = display.textContent + "1"
    } else if (e.target.matches("button#two")) {
        content.push(2);
        display.textContent = display.textContent + "2"
    } else if (e.target.matches("button#three")) {
        content.push(3);
        display.textContent = display.textContent + "3"
    } else if (e.target.matches("button#four")) {
        content.push(4);
        display.textContent = display.textContent + "4"
    } else if (e.target.matches("button#five")) {
        content.push(5);
        display.textContent = display.textContent + "5"
    } else if (e.target.matches("button#six")) {
        content.push(6);
        display.textContent = display.textContent + "6"
    } else if (e.target.matches("button#seven")) {
        content.push(7);
        display.textContent = display.textContent + "7"
    } else if (e.target.matches("button#eight")) {
        content.push(8);
        display.textContent = display.textContent + "8"
    } else if (e.target.matches("button#nine")) {
        content.push(9);
        display.textContent = display.textContent + "9"
    } else if (e.target.matches("button#zero")) {
        content.push(0);
        display.textContent = display.textContent + "0"
    } else if (e.target.matches("button#equal")) {
        let result = operate();
        display.textContent = result;
        content = [result];
    } else if (e.target.matches("button#plus")) {
        handleOperator ("+", "a")
    } else if (e.target.matches("button#minus")) {
        handleOperator ("−", "b")
    } else if (e.target.matches("button#multiply")) {
        handleOperator ("×", "c")
    } else if (e.target.matches("button#divide")) {
        handleOperator ("÷", "d")
    } 
});
// 버튼 상호작용 이벤트리스너 (디스플레이 업데이트 / 계산 알고리즘용 배열 업데이트)


