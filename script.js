
const cars = [
    {
        number: "01 A 123 BC",
        brand: "Toyota",
        speed: 50,
        owner: "Ali",
        violations: 0
    },
    {
        number: "02 B 456 CD",
        brand: "BMW",
        speed: 75,
        owner: "Farid",
        violations: 1
    },
    {
        number: "03 C 789 DE",
        brand: "Mercedes",
        speed: 95,
        owner: "Said",
        violations: 2
    },
    {
        number: "04 D 321 EF",
        brand: "Honda",
        speed: 120,
        owner: "Daler",
        violations: 3
    },
    {
        number: "05 E 654 FG",
        brand: "Audi",
        speed: 85,
        owner: "Bobojon",
        violations: 1
    }
];

const violators = [];

function checkCar(car) {
    const limit = 60;
    const overSpeed = car.speed - limit;

    if (car.speed <= limit) {
        return 0;
    } else if (overSpeed <= 20) {
        return 100;
    } else if (overSpeed <= 40) {
        return 300;
    } else {
        return 500;
    }
}

function checkCars() {
    const results = document.getElementById("results");

    results.innerHTML = "";
    violators.length = 0;

    let totalFine = 0;
    let fastestCar = cars[0];

    for (const car of cars) {
        const fine = checkCar(car);

        totalFine += fine;

        let status = "Нормально";
        let statusClass = "normal";

        if (fine > 0) {
            violators.push(car);
            status = "Нарушение";
            statusClass = "violation";
        }

        if (car.violations >= 3) {
            status = "Штрафстоянка";
            statusClass = "impound";
        }

        if (car.speed > fastestCar.speed) {
            fastestCar = car;
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${car.number}</td>
            <td>${car.brand}</td>
            <td>${car.owner}</td>
            <td>${car.speed} км/ч</td>
            <td>${fine} сомони</td>
            <td class="${statusClass}">${status}</td>
        `;

        results.appendChild(row);
    }

    document.getElementById("checkedCount").textContent =
        cars.length;

    document.getElementById("violatorCount").textContent =
        violators.length;

    document.getElementById("totalFine").textContent =
        totalFine;

    document.getElementById("fastestCar").textContent =
        fastestCar.brand + " — " +
        fastestCar.number + ", " +
        fastestCar.speed + " км/ч";

    const violatorNumbers = [];

    for (const car of violators) {
        violatorNumbers.push(car.number);
    }

    document.getElementById("violatorsList").textContent =
        violatorNumbers.length > 0
        ? violatorNumbers.join(", ")
        : "Нарушителей нет";
}
