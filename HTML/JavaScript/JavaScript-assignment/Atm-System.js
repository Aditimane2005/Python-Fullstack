let balance = 10000;
let choice;

do {
    choice = Number(prompt(
        "ATM Menu\n1. Check Balance\n2. Deposit Money\n3. Withdraw Money\n4. Exit\nEnter your choice:"
    ));

    switch (choice) {
        case 1:
            alert("Your balance is ₹" + balance);
            break;

        case 2:
            let deposit = Number(prompt("Enter deposit amount:"));

            if (deposit > 0) {
                balance = balance + deposit;
                alert("Deposit successful. New balance: ₹" + balance);
            } else {
                alert("Amount must be greater than zero.");
            }
            break;

        case 3:
            let withdraw = Number(prompt("Enter withdrawal amount:"));

            if (withdraw <= 0) {
                alert("Amount must be greater than zero.");
            } else if (withdraw > balance) {
                alert("Insufficient balance.");
            } else if (withdraw % 100 !== 0) {
                alert("Amount must be a multiple of 100.");
            } else {
                balance = balance - withdraw;
                alert("Please collect your cash. Remaining balance: ₹" + balance);
            }
            break;

        case 4:
            alert("Thank you for using the ATM.");
            break;

        default:
            alert("Invalid choice. Please enter 1 to 4.");
    }
} while (choice !== 4);