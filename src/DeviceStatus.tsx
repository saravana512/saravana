import { useEffect, useState } from "react";

interface BatteryManager extends EventTarget {
  level: number;
  charging: boolean;
}

function supportsBattery(
  browser: Navigator,
): browser is Navigator & { getBattery(): Promise<BatteryManager> } {
  return "getBattery" in browser && typeof browser.getBattery === "function";
}

function weatherDescription(code: number) {
  if (code === 0) return "Clear";
  if (code <= 3) return "Cloudy";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Showers";
  if (code === 85 || code === 86) return "Snow showers";
  if (code >= 95 && code <= 99) return "Thunderstorms";
  return "Conditions unavailable";
}

function DeviceStatus() {
  const [battery, setBattery] = useState("Battery …");
  const [weather, setWeather] = useState("Trichy …");
  const [weatherDetail, setWeatherDetail] = useState("Loading Trichy weather from Open-Meteo.");
  const [location, setLocation] = useState("Enable location");
  const [locationDetail, setLocationDetail] = useState(
    "Show your coordinates with browser permission. They stay in this browser; weather is for Trichy.",
  );
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    let active = true;
    let manager: BatteryManager | undefined;
    const update = () => {
      if (active && manager) {
        setBattery(
          `${manager.charging ? "Charging" : "Battery"} ${Math.round(manager.level * 100)}%`,
        );
      }
    };

    if (!supportsBattery(navigator)) {
      setBattery("Battery N/A");
      return;
    }

    navigator.getBattery().then(
      (value) => {
        if (!active) return;
        manager = value;
        update();
        manager.addEventListener("levelchange", update);
        manager.addEventListener("chargingchange", update);
      },
      () => {
        if (active) setBattery("Battery unavailable");
      },
    );

    return () => {
      active = false;
      manager?.removeEventListener("levelchange", update);
      manager?.removeEventListener("chargingchange", update);
    };
  }, []);

  useEffect(() => {
    let active = true;
    let request: AbortController | undefined;
    async function refreshWeather() {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 10000);
      try {
        // Use fixed public city coordinates; never send visitor geolocation.
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=10.79&longitude=78.70&current=temperature_2m,weather_code",
          { signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" },
        );
        if (!response.ok) throw new Error(`Weather service returned ${response.status}`);
        const data: unknown = await response.json();
        if (
          typeof data !== "object" ||
          data === null ||
          !("current" in data) ||
          typeof data.current !== "object" ||
          data.current === null ||
          !("temperature_2m" in data.current) ||
          typeof data.current.temperature_2m !== "number" ||
          !Number.isFinite(data.current.temperature_2m) ||
          !("weather_code" in data.current) ||
          typeof data.current.weather_code !== "number" ||
          !Number.isFinite(data.current.weather_code)
        ) {
          throw new Error("Weather service returned invalid conditions");
        }
        if (active) {
          const conditions = weatherDescription(data.current.weather_code);
          setWeather(`Trichy ${Math.round(data.current.temperature_2m)}°C`);
          setWeatherDetail(
            `${conditions} in Trichy · Open-Meteo · refreshes every 15 minutes. Your location is not sent.`,
          );
        }
      } catch {
        if (active) {
          setWeather("Weather N/A");
          setWeatherDetail(
            "Trichy weather is unavailable. The service may be offline or blocked; retries every 15 minutes.",
          );
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }
    void refreshWeather();
    const interval = window.setInterval(() => void refreshWeather(), 15 * 60 * 1000);
    return () => {
      active = false;
      request?.abort();
      window.clearInterval(interval);
    };
  }, []);

  function enableLocation() {
    if (!window.isSecureContext || !navigator.geolocation) {
      setLocation("Location N/A");
      setLocationDetail("Location requires HTTPS and a browser with geolocation support.");
      return;
    }
    setLocating(true);
    setLocation("Locating …");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation(
          `${Math.abs(coords.latitude).toFixed(2)}°${coords.latitude < 0 ? "S" : "N"} ${Math.abs(coords.longitude).toFixed(2)}°${coords.longitude < 0 ? "W" : "E"}`,
        );
        setLocationDetail(
          "Your approximate coordinates, shown only in this browser. Click to refresh. Weather remains for Trichy.",
        );
        setLocating(false);
      },
      (error) => {
        setLocation(error.code === 1 ? "Location blocked" : "Location N/A");
        setLocationDetail(
          error.code === 1
            ? "Location permission was denied. Allow location in browser site settings, then click to retry."
            : "Could not determine location. Click to retry.",
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  return (
    <div className="device-status">
      <div className="mx-auto flex min-h-8 max-w-[1440px] flex-wrap items-center justify-end gap-x-3 gap-y-1 px-4 py-1 sm:gap-x-5 sm:px-7">
        <span title="Device battery status. Not all browsers support the Battery API.">
          {battery}
        </span>
        <span title={weatherDetail} aria-label={`${weather}. ${weatherDetail}`}>
          {weather}
        </span>
        <button
          type="button"
          onClick={enableLocation}
          disabled={locating}
          title={locationDetail}
          aria-label={`${location}. ${locationDetail}`}
          className="cursor-pointer text-sky-300 transition hover:text-sky-100 disabled:cursor-wait"
        >
          {location}
        </button>
      </div>
    </div>
  );
}

export default DeviceStatus;
