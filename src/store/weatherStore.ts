import { WeatherData } from "@/types/weather";
import { create } from "zustand";

type WeatherStore = {
  cities: WeatherData[];
  addCity: (city: WeatherData) => void;
  removeCity: (id: number) => void;
  updateCity: (city: WeatherData) => void;
  setCities: (cities: WeatherData[]) => void;
  loadFromStorage: () => void;
};

export const useWeatherStore = create<WeatherStore>((set) => ({
  cities: [],

  loadFromStorage: () => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("cities");
    if (stored) {
      set({ cities: JSON.parse(stored) });
    }
  },

  addCity: (city) =>
    set((state) => {
      const updated = [...state.cities, city];
      localStorage.setItem("cities", JSON.stringify(updated));
      return { cities: updated };
    }),

  removeCity: (id) =>
    set((state) => {
      const updated = state.cities.filter((c) => c.id !== id);
      localStorage.setItem("cities", JSON.stringify(updated));
      return { cities: updated };
    }),

  updateCity: (city) =>
    set((state) => {
      const updated = state.cities.map((c) => (c.id === city.id ? city : c));
      localStorage.setItem("cities", JSON.stringify(updated));
      return { cities: updated };
    }),

  setCities: (cities) => {
    localStorage.setItem("cities", JSON.stringify(cities));
    set({ cities });
  },
}));
