const fs  = require('fs');
const path = require('path');

const filePath = path.join("DataSets", 'Fashion Dataset.csv');
const outputPath = path.join("DataSets", 'Fashion Dataset.json');

let jsonData = [];

fs.readFile(filePath, 'utf8', (err, data) => {
    if(err){
        console.error("error reading file:", err);
        return;
    }

    console.log("file read successfully ...");

    let dataArray = data.split('\n');
    let headers = dataArray[0].split(',');

    for(let i = 1; i < dataArray.length; i++){
        const temp = {};
        const values = dataArray[i].split(',');

        for(let j = 0; j < headers.length; j++){
            temp[headers[j]] = values[j];
        }

        jsonData.push(temp);
    }

    fs.writeFile(outputPath, JSON.stringify(jsonData, null, 2), 'utf8', (err) => {
        if(err){
            console.error("error writing file:", err);
            return;
        }
        console.log("file written successfully ...");
    });
});