function Student(name,age,cgpa,lang)
{
    this.name=name;
    this.age=age;
    this.cgpa=cgpa;
    this.lang=lang;


    this.display=function()
    {
        console.log(this.name);
        console.log(this.age);
        console.log(this.cgpa);
        console.log(this.lang);
    }
}




let student1= new Student("Shahriar",22,3.64,"English");
let student2= new Student("Lutfor",32,3.94,"English");
let student3= new Student("Antor",28,3.44,"English");

student1.display();
student3.display();