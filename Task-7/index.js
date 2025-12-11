const URL = "https://jsonplaceholder.typicode.com/users";

const fs = require('fs');


async function Fetch(url){
    const res = await fetch(url);
    const data = await res.json();
    const formatedData = []
    data.forEach(element => {
        formatedData.push({"id" : element.id, "name" : element.name, "email" : element.email });
    });

    console.log(formatedData);
    formatedData.sort((a, b) => a.name.localeCompare(b.name));
    console.log(formatedData);

    fs.writeFileSync('user-clean.json', JSON.stringify(formatedData, null, 2));

}

Fetch(URL);