const uri = 'http://localhost:56031/WeatherForecast';
const btn = document.getElementById('btn')
const tableBody = document.getElementById('tableBody')

function _displayItems(data) {

    let parsedJson = JSON.parse(data);
    tableBody.innerHTML = '';

    parsedJson.forEach(item => {
        console.log(item.date)
        console.log(item.temperatureC)
        console.log(item.summary)

        let tr = tableBody.insertRow();

        let td1 = tr.insertCell(0);
        let textNode = document.createTextNode(item.date);
        td1.appendChild(textNode);

        let td2 = tr.insertCell(1);
        textNode = document.createTextNode(`${item.temperatureC} °C`);
        td2.appendChild(textNode);

        let td3 = tr.insertCell(2);
        textNode = document.createTextNode(item.summary);
        td3.appendChild(textNode);
    });
}

function getItems() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", uri, true);
    xhr.onload = function () {
        console.log("AVERY TEST")
        if (xhr.status === 200) {
            _displayItems(xhr.responseText)
        }
    }
    xhr.send()
}

btn.addEventListener("click", getItems)
