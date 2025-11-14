const {test,expect}=require('@playwright/test');
let userId;


test("Get Users",async({request})=>{
    const response = await request.get('https://reqres.in/api/users?page=2');
     console.log(await response.json());
     expect(response.status()).toBe(200);   
})

test("Create User",async({request})=>{

   const response =  await request.post("https://reqres.in/api/users",
    {
        data:{"name":"sumit","job":"QA"
        },
        headers:{"Accept":"application/json"
        }
    }
   );
   console.log(await response.json());
   expect (response.status()).toBe(201);
   let res = await response.json();
   userId = res.id;
   console.log(userId);
})
test("Update User",async({request})=>{
   const response = await request.put("https://reqres.in/api/users/"+userId,
        {
            data:{"name":"sumit koley","job":"QA Engineer"},
            headers:{"Accept":"application/json"}
        }
    );
    console.log(await response.json());
    expect(response.status()).toBe(200);
})
