const cart = {
    items: [],
    totalAmount: 0,

    // Add your methods here
    addItem:function(itemName,itemPrice){
        this.items.push({
            itemName:itemName,
            itemPrice:itemPrice
        });

        this.totalAmount+=itemPrice;
    },
    displayCart:function()
    {
        console.log(this.items);
        console.log("Cart Total",this.totalAmount);
    },
    removeItem:function(itemName)
    {
        let filteredarray=this.items.filter((item)=>{
            if(item.itemName===itemName)
            {
                this.totalAmount-=item.itemPrice;
                return false;
            }
                return true;
        });
            this.items=filteredarray;
    }
   
};

// Test your cart below

cart.addItem("Keyboard", 1500);
cart.addItem("Mouse", 700);
cart.addItem("Monitor", 8000);

cart.displayCart();

cart.removeItem("Mouse");

cart.displayCart();