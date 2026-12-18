class SmartLight {
    #brightness=0;
    isOn=false;

    turnOn(){
        this.isOn=true;
    }

    turnOff(){
        this.isOn=false;
    }

    setBrightness(value){
        if(value>=0 && value<=100){
            this.#brightness=value;
        }
        else {
            console.log("Brightness must be between 0 and 100");
        }
    }

    getStatus() {
        return `Smart Light: ${this.isOn ? "ON" : "OFF"}, Brightness: ${this.#brightness}%`;
    }
}

class SmartAC {
    #temperature=0;
    isOn=false;

    turnOn(){
        this.isOn=true;
    }

    turnOff(){
        this.isOn=false;
    }
    setTemperature(value){
        if(value>=16 && value<=30){
            this.#temperature=value;
        }
        else {
            console.log("Temperature must be between 16 and 30");
        }
    }

    getStatus() {
        return `Smart AC: ${this.isOn ? "ON" : "OFF"}, Temperature: ${this.#temperature}°C`;
    }
}

class SmartSpeaker {
    #volume=0;
    isOn=false;

    turnOn(){
        this.isOn=true;
    }

    turnOff(){
        this.isOn=false;
    }

    setVolume(value){
         if(value>=0 && value<=100){
            this.#volume=value;
        }
        else {
            console.log("Volume must be between 0 and 100");
        }
    }

    getStatus() {
        return `Smart Speaker: ${this.isOn ? "ON" : "OFF"}, Volume: ${this.#volume}%`;
    }
}

class SmartHome {
    constructor(){
        this.light=new SmartLight();
        this.ac=new SmartAC();
        this.speaker=new SmartSpeaker();
    }

    activateAllDevices(){
        this.light.turnOn();
        this.ac.turnOn();
        this.speaker.turnOn();
    }

    deactivateAllDevices(){
        this.light.turnOff();
        this.ac.turnOff();
        this.speaker.turnOff();
    }

    showDeviceStatus(){
        this.light.getStatus();
        this.ac.getStatus();
        this.speaker.getStatus();
    }
}

let myHome=new SmartHome();

myHome.light.setBrightness(80);
myHome.ac.setTemperature(22);
myHome.speaker.setVolume(60);

myHome.activateAllDevices();

myHome.showDeviceStatus();