class Engine {
    start() {
      console.log("my car started");
    };
}

class MusicSystem {
    playMusic() {
        console.log("playing music");
    }
}

class Vehicle{
    constructor(type)
    {
        this.type=type;
        this.engine=new Engine();
    }

    drive()
    {
        console.log("My vehicle is running")
    }

    enjoyDrive(para1)
    {
        console.log(para1);
    }
}

class Car extends Vehicle {
    constructor(type,brand)
    {
        super(type);
        this.brand=brand;
        this.musSystem=new MusicSystem();
    }

    enjoyDrive(para1,para2)
    {
        console.log(para1,para2)
        this.engine.start();
        console.log("now calling the parent drive func");
        super.enjoyDrive(30);
    }
}

let car1=new Car("car","Ford");

car1.musSystem.playMusic();

car1.engine.start();
car1.enjoyDrive(10,10);

new Vehicle('car').enjoyDrive(20);

    // Create startCar()


    // Create enjoyDrive()




// Create a Car instance


// Test its methods