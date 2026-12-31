let myuser={};
let url='https://jsonplaceholder.typicode.com/users/1';
console.log(myuser);

function updateUser()
{
    fetch(url)
    .then(
        (r)=>{return r.json();}
    )
    .then(
        (u)=>{
            console.log(u);
            myuser=u;
            return u;
        }
    )
    .then(
        (u)=>{
            u.dummy="this is dummy key";
            u.name="Rajat";
            u.dummyO={
                id:1
            }

            fetch(url,{
                method:"PUT",
                headers:{
                    'Content-type':'application/json'
                },
                body:JSON.stringify(u)
            })
            .then(
                (r)=>{return r.json();}
            )
            .then(
                (u)=>{
                    console.log("updated user",u);
                    return u;
                }
            )
        }
    )
}

updateUser();