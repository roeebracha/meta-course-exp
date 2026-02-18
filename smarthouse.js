class Device {
    constructor(name, type){
        this.name = name;
        this.type = type;
        this.isOn = false;
        this.lightPower = 0;
}

    turnOn(){
        this.isOn = true;
    }
    turnOff(){
        this.isOn = false;
    }
    toggle(){
        this.isOn = (lightPower);
    }
}
