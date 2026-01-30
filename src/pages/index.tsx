import { useCallback, useEffect, useState } from "react";
import styles from "../styles/Home.module.scss";
import SearchIcon from "@mui/icons-material/Search";
import { useWeatherStore } from "@/store/weatherStore";
import RefreshIcon from "@mui/icons-material/Refresh";
import DeleteIcon from "@mui/icons-material/Delete";
import PlaceIcon from "@mui/icons-material/Place";
import { useRouter } from "next/router";

export default function Home() {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const cities = useWeatherStore((state) => state.cities);
  const addCity = useWeatherStore((state) => state.addCity);
  const updateCity = useWeatherStore((state) => state.updateCity);

  const router = useRouter();

  const openDetails = (id: number) => {
    router.push(`/city/${id}`);
  };

  const handleAddCity = async () => {
    try {
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
      );
      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      if (cities.some((c) => c.id === data.id)) {
        setError("City already added");
        return;
      }
      addCity(data);
      setCity("");
    } catch {
      setError("City not found");
    }
  };

  const refreshCity = useCallback(
  async (cityName: string) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
    );

    const data = await res.json();
    updateCity(data);
  },
  [updateCity]
);

  const loadFromStorage = useWeatherStore((state) => state.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (cities.length === 0) return;

    cities.forEach((city) => {
      refreshCity(city.name);
    });
  }, [cities, refreshCity]);

  const removeCity = useWeatherStore((state) => state.removeCity);

  const getWeatherIcon = (main: string) => {
    switch (main) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
      case "Drizzle":
        return "🌧";
      case "Snow":
        return "❄️";
      case "Thunderstorm":
        return "⛈";
      default:
        return "🌤";
    }
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>
        <span>W</span>
        <span>E</span>
        <span>A</span>
        <span>T</span>
        <span>H</span>
        <span>E</span>
        <span>R</span>
        <br />
        <span>A</span>
        <span>P</span>
        <span>P</span>
      </h1>
      <form
        className={styles.searchBox}
        onSubmit={(e) => {
          e.preventDefault();
          handleAddCity();
        }}
      >
        <input
          type="text"
          className={styles.searchInput}
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setError("");
          }}
          placeholder="Enter city"
        />

        <button className={styles.searchButton} type="submit">
          <SearchIcon />
        </button>
      </form>

      <div className={styles.cardsGrid}>
        {cities.map((weather) => (
          <div
            key={weather.id}
            className={styles.card}
            onClick={() => openDetails(weather.id)}
          >
            <div className={styles.cardContent}>
              <h2 className={styles.city}>
                <PlaceIcon className={styles.locationIcon} />
                {weather.name}
              </h2>
              <p className={styles.temp}>{Math.round(weather.main.temp)} °C</p>
              <p className={styles.desc}>{weather.weather[0].description}</p>
              <div className={styles.weatherEmoji}>
                {getWeatherIcon(weather.weather[0].main)}
              </div>
            </div>

            <div className={styles.actions}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  refreshCity(weather.name);
                }}
                aria-label="Refresh weather"
              >
                <RefreshIcon fontSize="small" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeCity(weather.id);
                }}
                aria-label="Remove city"
              >
                <DeleteIcon fontSize="small" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {error && <p>{error}</p>}
    </main>
  );
}
