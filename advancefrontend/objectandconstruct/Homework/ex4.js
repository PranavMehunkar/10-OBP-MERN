function BankAccount(name, accountNumber, accountType, balance) {

    // Initialize instance properties
    this.name=name;
    this.accountNumber=accountNumber;
    this.accountType=accountType;
    this.balance=balance;

    // Create deposit()
    this.deposit=function(addamount)
    {
        this.balance+=addamount;
    }

    // Create withdraw()
    this.withdraw=function(withdrawalAmount)
    {
        if(withdrawalAmount<balance){
            this.balance-=withdrawalAmount;
        }
        else {
            console.log("Amount is greater than balance")
        } 
    },

    // Create checkBalance()
    this.checkBalance=function()
    {
        console.log(`Balance of ${this.name} is ${this.balance}`);
    },

    // Create displayAccountDetails()
    this.displayAccountDetails=function()
    {
        console.log(`Name of account holder is ${this.name}, Account number is ${this.accountNumber}, Account type is ${this.accountType}, Balance is ${this.balance}`);
    }

    // Create transferMoney()
    this.transferMoney=function(receiver,addamount)
    {
        this.balance-=addamount;
        receiver.balance+=addamount;
    }
}

// Create at least four accounts
    let account1=new BankAccount("Rahul",12345,"Saving",1000);
    let account2=new BankAccount("Pranav",23456,"RD",2000);
    let account3=new BankAccount("Anway",34567,"Saving",3000);
    let account4=new BankAccount("Jatin",45678,"RD",4000);

// Perform banking operations
account1.checkBalance();

account2.deposit(100);
account2.checkBalance();

account3.withdraw(100);
account3.checkBalance();

account2.transferMoney(account3,2000);
account2.checkBalance();
account3.checkBalance();

// Display updated account details
account1.displayAccountDetails();
account2.displayAccountDetails();
account3.displayAccountDetails();
account4.displayAccountDetails();