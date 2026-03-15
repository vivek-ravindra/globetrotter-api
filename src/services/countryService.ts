import axios from 'axios';
import { getFromCache, setCache } from '../utils/cache';

const API_URL = 'https://restcountries.com/v3.1/all';

// Fetch all countries
export const fetchAllCountries = async () => {
  const cacheKey = 'allCountries';
  const cachedData = getFromCache(cacheKey);

  if (cachedData) {
    console.log('Returning cached data for all countries.');
    return cachedData;
  }

  try {
    const response = await axios.get(`${API_URL}?fields=cca2,cca3,name,flags,region,timezones`, {
      headers: {
        "Accept-Encoding": "gzip, deflate", // Request compressed response
      },
    });
    console.log('Fetching data for all countries.', response.data);
    setCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching countries');
  }
};

// Fetch country by code
export const fetchCountryByCode = async (code: string) => {
  const cacheKey = `country-${code}`;
  const cachedData = getFromCache(cacheKey);

  if (cachedData) {
    console.log(`Returning cached data for country code: ${code}`);
    return cachedData;
  }

  try {
    const response = await axios.get(`https://restcountries.com/v3.1/alpha/${code}`);
    setCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching country with code: ${code}`);
  }
};

// Filter countries by region
export const fetchCountriesByRegion = async (region: string) => {
  const allCountries = await fetchAllCountries();
  return allCountries.filter((country: any) => country.region === region);
};

// Search countries by name, capital, region, or timezone
export const searchCountries = async (name?: string, capital?: string, region?: string, timezone?: string) => {
  const allCountries = await fetchAllCountries();
  return allCountries.filter((country: any) => {
    const matchesName = name ? country.name.common.toLowerCase().includes(name.toLowerCase()) : true;
    const matchesCapital = capital ? country.capital && country.capital[0].toLowerCase().includes(capital.toLowerCase()) : true;
    const matchesRegion = region ? country.region.toLowerCase() === region.toLowerCase() : true;
    const matchesTimezone = timezone ? country.timezones && country.timezones.some((tz: any) => tz.includes(timezone)) : true;
    return matchesName && matchesCapital && matchesRegion && matchesTimezone;
  });
};