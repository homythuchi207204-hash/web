const apiKey = "YOUR_API_KEY"; // Thay API Key của bạn vào đây
const city = "Ho Chi Minh"; // Bạn có thể đổi thành thành phố của mình

async function fetchWeather() {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=vi`
        );
        const data = await response.json();

        if (data.cod === 200) {
            document.getElementById('weather-info').innerHTML = `
                <p><strong>${data.name}</strong>: ${data.main.temp}°C</p>
                <p>${data.weather[0].description}</p>
            `;
        } else {
            document.getElementById('weather-info').innerText = "Không tìm thấy địa điểm.";
        }
    } catch (error) {
        document.getElementById('weather-info').innerText = "Lỗi tải thời tiết.";
    }
}

fetchWeather();