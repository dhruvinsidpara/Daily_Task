const BankAccount = {
    accountNumber: "12345678901234",
    routingNumber: "987654321",
    balance: 5000,
    transactionHistory: [200, -100, 300],

    toJSON() {
        return {
            accountNumber: "****" + this.accountNumber.slice(-4),
            balance: this.balance,
            transactionHistory: this.transactionHistory
        };
    }
};

console.log(JSON.stringify(BankAccount, null, 2));
