table_creater(10);
//this is the function table  reater
function table_creater(table_max) {
let table
let max = table_max;
//creating the table
table = "<table>";
for (let j = -1; j <= max ; j++){
    //creating new row
    table += "<tr>";
    if(j == -1){
        table += "<td class='x'>"
        table += "x"
        table += "</td>"
    }else{
        table += "<td class='first-col'>";
        table += j;
        table += "</td>";
    }
    for(let i = 0; i<= max ; i++){
        if ( j == -1){
            table +="<td class = first-row >"
            table += i;
            table += "</td>";
        }else if (i == j){
            table += "<td class = 'squre' >";
            table += i * j;
            table += "</td>";
        }else {
            table +="<td>"
            table += i * j;
            table += "</td>";
        }
    }
    table += "</tr>";
}
table += "</table>";

document.getElementById("table").innerHTML=table
//playing the sfx
sfx();
}

//controller
function update_value(value){
    document.getElementById("selectedvalue").innerHTML =
     "selected value:" + value;
     // creating the table  with the new value
     table_creater(value);
}

function sfx() {
    const audio = document.getElementById("sfx")
    audio.pause();
    audio.currentTime = 0;
    audio.play();
}