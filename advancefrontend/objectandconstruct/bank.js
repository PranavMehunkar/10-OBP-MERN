function BankAccount(name, accountNumber, balance) {
    this.name=name;
    this.accountNumber=accountNumber;
    this.balance=balance;

    this.deposit=function(addamount)
    {
        this.balance+=addamount;
    };
    this.withdraw=function(withdrawalAmount)
    {
        this.balance-=withdrawalAmount;
    };
    this.displayBalance=function()
    {
        console.log(`Balance of ${this.name} is ${this.balance}`);
    }

}

// Create three bank account instances

// let acc1=new BankAccount("Ajay",'1234567',100);

let accounts=[];
for(let i=0;i<3;i++)
{
    let acc=new BankAccount(`Rajat${i+1}`,`12345${i+1}`,1000+i+1);
    accounts.push(acc);
}

accounts[1].displayBalance();

accounts[1].deposit(100);

accounts[1].displayBalance();

accounts[1].withdraw(900);

accounts[1].displayBalance();

// Perform deposit and withdrawal operations
console.log(accounts[0].displayBalance ===accounts[2].displayBalance);

// Display account details