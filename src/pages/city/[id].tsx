import { useRouter } from "next/router";
import { useWeatherStore } from "@/store/weatherStore";
import styles from "../../styles/City.module.scss";
import ArrowBackTwoToneIcon from "@mui/icons-material/ArrowBackTwoTone";

export default function CityDetails() {
  const router = useRouter();
  const { id } = router.query;

  const cities = useWeatherStore((state) => state.cities);

  const city = cities.find((c) => c.id === Number(id));

  if (!city) {
    return <p>Loading...</p>;
  }

  return (
    <main className={styles.container}>
      <button onClick={() => router.back()} className={styles.back}>
        <ArrowBackTwoToneIcon />
        Back
      </button>

      <section className={styles.card}>
        <h1 className={styles.city}>{city.name}</h1>

        <div className={styles.mainInfo}>
          <span className={styles.temp}>{Math.round(city.main.temp)}°</span>
          <span className={styles.desc}>{city.weather[0].description}</span>
        </div>

        <div className={styles.details}>
          <div>
            <span>Feels like</span>
            <strong>{Math.round(city.main.feels_like)}°</strong>
          </div>
          <div>
            <span>Humidity</span>
            <strong>{city.main.humidity}%</strong>
          </div>
          <div>
            <span>Pressure</span>
            <strong>{city.main.pressure} hPa</strong>
          </div>
          <div>
            <span>Wind</span>
            <strong>{city.wind.speed} m/s</strong>
          </div>
          <div className={styles.full}>
            <span>Min / Max</span>
            <strong>
              {Math.round(city.main.temp_min)}° /{" "}
              {Math.round(city.main.temp_max)}°
            </strong>
          </div>
        </div>
      </section>
    </main>
  );
}
