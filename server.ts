import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import * as cheerio from "cheerio";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to get weather
  app.post("/api/weather", async (req, res) => {
    try {
      const { lat, lon } = req.body;
      let cityName = "北京"; // Default
      let temp = "未知";
      let weather = "未知";
      let suggestion = "适宜外出散步";

      if (lat && lon) {
        try {
          // Reverse geocode using Nominatim (OpenStreetMap)
          const geoUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
          const geoRes = await axios.get(geoUrl, {
            headers: { "User-Agent": "WeatherApp/1.0" },
            timeout: 5000
          });
          
          if (geoRes.data && geoRes.data.address) {
            const address = geoRes.data.address;
            cityName = address.city || address.town || address.village || address.county || address.state || "北京";
            cityName = cityName.replace(/[市区县省]/g, "");
          }
        } catch (e) {
          console.error("Geocoding failed, using default city");
        }
      }

      try {
        // 1. Search for city code on weather.com.cn
        const searchUrl = `http://toy1.weather.com.cn/search?cityname=${encodeURIComponent(cityName)}`;
        const searchRes = await axios.get(searchUrl, { timeout: 5000 });
        
        let cityCode = "101010100"; // Default Beijing
        
        const match = searchRes.data.match(/\(\[(.*?)\]\)/);
        if (match && match[1]) {
          const firstResult = JSON.parse(`[${match[1]}]`)[0];
          if (firstResult && firstResult.ref) {
            cityCode = firstResult.ref.split("~")[0];
          }
        }

        // 2. Scrape weather data from weather.com.cn
        const weatherUrl = `http://www.weather.com.cn/weather1d/${cityCode}.shtml`;
        const weatherRes = await axios.get(weatherUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
          },
          responseType: 'arraybuffer',
          timeout: 5000
        });
        
        const html = weatherRes.data.toString('utf-8');
        const $ = cheerio.load(html);
        
        // Try to parse from the hidden script
        const scriptData = html.match(/var hour3data=({.*?});/);
        if (scriptData && scriptData[1]) {
          try {
            const data = JSON.parse(scriptData[1]);
            if (data && data["1d"] && data["1d"].length > 0) {
              const current = data["1d"][0];
              const parts = current.split(",");
              if (parts.length >= 3) {
                weather = parts[1];
                temp = parts[2] + "°C";
              }
            }
          } catch(e) {}
        }
        
        // Fallback to DOM parsing if script fails
        if (temp === "未知") {
          const temSpan = $('.tem span').first().text();
          if (temSpan) temp = temSpan + "°C";
          
          const wea = $('.wea').first().text();
          if (wea) weather = wea;
        }
        
        // Get suggestion
        const zsDesc = $('.zs li').first().find('p').text();
        if (zsDesc) {
          suggestion = zsDesc;
        }
      } catch (error) {
        console.error("China Weather Network scraping failed, using fallback API");
        // Fallback to open-meteo if weather.com.cn is blocked by container network
        const fallbackLat = lat || 39.9042;
        const fallbackLon = lon || 116.4074;
        const fallbackUrl = `https://api.open-meteo.com/v1/forecast?latitude=${fallbackLat}&longitude=${fallbackLon}&current_weather=true`;
        
        const fallbackRes = await axios.get(fallbackUrl);
        if (fallbackRes.data && fallbackRes.data.current_weather) {
          const current = fallbackRes.data.current_weather;
          temp = `${current.temperature}°C`;
          
          // Simple weather code mapping
          const code = current.weathercode;
          if (code === 0) weather = "晴朗";
          else if (code <= 3) weather = "多云";
          else if (code <= 49) weather = "雾";
          else if (code <= 69) weather = "雨";
          else if (code <= 79) weather = "雪";
          else weather = "阴";
          
          suggestion = "天气数据由备用接口提供（中国天气网连接超时）";
        }
      }

      res.json({
        city: cityName,
        temp,
        weather,
        suggestion
      });
      
    } catch (error) {
      console.error("Weather fetch error:", error);
      res.status(500).json({ error: "Failed to fetch weather" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
