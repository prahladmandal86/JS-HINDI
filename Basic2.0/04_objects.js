// const tinderUser = new Object()
const tinderUser = {};


tinderUser.id = "123abc";
tinderUser.name = "Sammy";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Prahlad",
            lastname: "Kumar"
        }
    }
}
// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "a", 4: "b"};
const obj4 = {5: "a", 6: "b"};

// const obj3 = {obj1, obj2}
// const obj3 = Object.assign({}, obj1, obj2, obj4);

const obj3 = {...obj1, ...obj2}
// console.log(obj3);   

const users = [
    {
        email: "user1@gmail.com"
    },
    {
        email: "user2@gmail.com"
    }
];

// console.log(users[1].email);
// users[1].email;
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); 


const course = {
    coursename: "JavaScript",
    price: 299,
    courseInstructor: "Prahlad",
}
// course.courseInstructor

const {courseInstructor} = course;

console.log(courseInstructor);

[
    {},
    {},
    {}
]