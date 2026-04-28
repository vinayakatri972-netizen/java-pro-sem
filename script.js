const API_KEY = 'a41c0485cd5ba5283e702ae79b2425f6';
const inp = document.querySelector('#city');
const btn = document.querySelector('#btn');
const out = document.querySelector('#result');

btn.addEventListener('click', () => {
    getWeather();
});

async function getWeather() {
    const city = inp.value;
    
    
    if (!city.trim()) {
        out.innerHTML = '<p style="color: red;">Please enter a city name</p>';
        return;
    }
    
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url);
        
        
        if (!response.ok) {
            out.innerHTML = '<p style="color: red;">City not found! Please try again.</p>';
            return;
        }
        
        const data = await response.json();
        
   
        const { name, main, weather, wind, clouds, sys } = data;
        const { temp, feels_like, humidity, pressure } = main;
        const { main: weatherType, description } = weather[0];
        const { speed } = wind;
        
       
        out.innerHTML = `
            <div style="border: 2px solid #3498db; padding: 20px; border-radius: 8px; background: #ecf0f1; max-width: 500px;">
                <h2 style="margin-top: 0; color: #2c3e50;">${name}</h2>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>🌡️ Temperature</strong>
                        <p style="font-size: 20px; margin: 5px 0; color: #e74c3c;">${temp}°C</p>
                    </div>
                    
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>🤔 Feels Like</strong>
                        <p style="font-size: 20px; margin: 5px 0; color: #3498db;">${feels_like}°C</p>
                    </div>
                    
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>💧 Humidity</strong>
                        <p style="font-size: 20px; margin: 5px 0; color: #16a085;">${humidity}%</p>
                    </div>
                    
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>💨 Wind Speed</strong>
                        <p style="font-size: 20px; margin: 5px 0; color: #8e44ad;">${speed} m/s</p>
                    </div>
                    
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>🔽 Pressure</strong>
                        <p style="font-size: 20px; margin: 5px 0; color: #f39c12;">${pressure} hPa</p>
                    </div>
                    
                    <div style="background: white; padding: 10px; border-radius: 5px;">
                        <strong>☁️ Condition</strong>
                        <p style="font-size: 18px; margin: 5px 0; color: #2c3e50; text-transform: capitalize;">${description}</p>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        out.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}