const a = document.querySelector(".wh1")
const b = document.querySelector(".wh2")
const c = document.querySelector(".wh3")
const d = document.querySelector(".wh4")
const e = document.querySelector(".wh5")


function getWeather(country, element) {
    let url = `https://restcountries.com/v3.1/name/${country}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
                console.log(data);
                console.log(data.cod);
            if (data) {
                element.textContent = data[0].subregion;
            } else {
                element.textContent = "Topilmadi";
            }
        })
        .catch(() => {
            element.textContent = "Xato";
        });
}


getWeather("Uzbekistan", a);
getWeather("Britain", b);
getWeather("Russia", c);
getWeather("America", d);
getWeather("UAE", e);
