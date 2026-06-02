// Base Vehicle class containing common vehicle behaviors
class Vehicle {

    // Moves the vehicle forward
    public void forward() {
        System.out.println("Vehicle can accelerate in forward direction.");
    }

    // Moves the vehicle in reverse
    public void reverse() {
        System.out.println("Vehicle can accelerate in reverse direction.");
    }
}

// SUV class inherits from Vehicle and overrides its methods
class SUV extends Vehicle {

    // SUV-specific implementation of forward movement
    @Override
    public void forward() {
        System.out.println("SUV can accelerate in forward direction.");
    }

    // SUV-specific implementation of reverse movement
    @Override
    public void reverse() {
        System.out.println("SUV can accelerate in reverse direction.");
    }
}

// SportsCar class inherits from Vehicle and overrides its methods
class SportsCar extends Vehicle {

    // Sports car accelerates quickly when moving forward
    @Override
    public void forward() {
        System.out.println("Sports car can accelerate quickly in forward direction.");
    }

    // Sports car's reverse behavior
    @Override
    public void reverse() {
        System.out.println("Sports car can reverses with limited rear visibility.");
    }
}

// Hybrid class inherits from Vehicle and overrides its methods
class Hybrid extends Vehicle {

    // Hybrid uses both electric and gas power when moving forward
    @Override
    public void forward() {
        System.out.println("Hybrid moves forward using electric and gas power.");
    }

    // Hybrid uses electric power when reversing
    @Override
    public void reverse() {
        System.out.println("Hybrid quietly reverses using electric power.");
    }
}

// Driver class to demonstrate inheritance and polymorphism
public class Main {

    public static void main(String[] args) {

        // Create Vehicle references pointing to different vehicle types
        Vehicle suv = new SUV();
        Vehicle sportsCar = new SportsCar();
        Vehicle hybrid = new Hybrid();

        // Demonstrate polymorphism through overridden methods
        suv.forward();
        suv.reverse();

        sportsCar.forward();
        sportsCar.reverse();

        hybrid.forward();
        hybrid.reverse();
    }
}
