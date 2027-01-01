
async function getData() {
    const response = await fetch("https://api.apilayer.net/weatherstack/current?access_key=86067b3fb082449acc429ee1589c5f59&query=New%20York");
    const data = await response.json();
    console.log(data);

    const mydiv = document.getElementById('mydiv');
    const city = document.getElementById('city');
    const temperature = document.getElementById('temperature');
    const time = document.getElementById('time');
    const myIcon = document.getElementById('myIcon');

    myIcon.src = data.current.weather_icons[0];

    mydiv.innerText = "Juste pour tester";

    city.innerText = data.location.name;

    temperature.innerText = data.current.temperature + " °C";

    time.innerText = data.current.observation_time;

}

getData();




