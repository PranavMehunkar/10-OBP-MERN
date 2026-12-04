let obj={
a:"rajat", // values can be of any type like array, number, string, null,
// function, object, boolean
// if value is not a function // properties of object
func: function(){console.log("test");} // method of object

objk:{
    l:10,
    p:{k:90}
}

};

//
let Name="ll";

obj.keyName=Value; // this is when you already know the keyname
obj.keyName // reading the value of this key
delete obj.keyName // this is for deleting the key

obj[keyName]=Value;
obj[keyName]
delete obj[keyName];

// obj['Name']="Singh";

// obj.func

for(let key in obj)
{
    console.log(obj[key]);
}

console.log(obj);
let arrofKeys=['a','k','c'];
let inobj={}

const company = {
  id: 1,
  name: "CEO - Raj",
  employees: [
    {
      id: 2,
      name: "CTO - Aman",
      employees: [
        {
          id: 5,
          name: "Engineering Manager - Rahul",
          employees: [
            {
              id: 9,
              name: "Senior Developer - Karan",
              employees: [
                {
                  id: 13,
                  name: "Developer - Mohit",
                  employees: [
                    {
                        id: 13,
                        name: "Intern - pooja",
                        employees: []
                    },
                  ]
                },
                {
                  id: 14,
                  name: "Developer - Arjun",
                  employees: []
                }
              ]
            },
            {
              id: 10,
              name: "Senior Developer - Priya",
              employees: [
                {
                  id: 15,
                  name: "Developer - Neha",
                  employees: []
                }
              ]
            }
          ]
        },
        {
          id: 6,
          name: "Engineering Manager - Sneha",
          employees: [
            {
              id: 11,
              name: "Developer - Rohan",
              employees: []
            },
            {
              id: 12,
              name: "Developer - Simran",
              employees: []
            }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "CFO - Vikram",
      employees: [
        {
          id: 7,
          name: "Finance Manager - Anjali",
          employees: [
            {
              id: 16,
              name: "Accountant - Dev",
              employees: []
            }
          ]
        }
      ]
    },
    {
      id: 4,
      name: "CMO - Meera",
      employees: [
        {
          id: 8,
          name: "Marketing Manager - Kabir",
          employees: [
            {
              id: 17,
              name: "Marketing Executive - Tara",
              employees: []
            },
            {
              id: 18,
              name: "Marketing Executive - Yash",
              employees: []
            }
          ]
        }
      ]
    }
  ]
};

let ans='';
let maxCount='';

// if we have a machine that prints name of objects and every
// nested objects in its employee array;

// function func1(obj)
// {
//     obj.name;
//     for(let i=0;i<obj.employee.length;i++)
//     {

//     }
// }

// what should be my function syntax so that i can use same
// syntax for calling function inside

function mysol(obj)
{
  console.log(obj.name);
  let reportingEm=obj.employees;
  if(maxCount<reportingEm.length)
  {
    maxCount=reportingEm.length;
    ans=obj.name;
  }
  for(let i=0;i<reportingEm.length;i++)
  {
    mysol(reportingEm[i]);
  }
}

mysol(company);