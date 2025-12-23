function prototypeInheritance() {
    function Parent() {
        this.parentProperty = "I am a property from Parent";
    }
    Parent.prototype.parentMethod = function() {
        return "I am a method from Parent";
    };

    function Child() {
        Parent.call(this); 
        this.childProperty = "I am a property from Child";
    }
    Child.prototype = Object.create(Parent.prototype);
    Child.prototype.constructor = Child;
    Child.prototype.childMethod = function() {
        return "I am a method from Child";
    };
    const childInstance = new Child();
    console.log(childInstance.parentProperty); 
    console.log(childInstance.childProperty); 
    console.log(childInstance.parentMethod()); 
    console.log(childInstance.childMethod()); 
}
prototypeInheritance();
