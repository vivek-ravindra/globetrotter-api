import { Request, Response } from 'express';
import { fetchAllCountries, fetchCountryByCode, fetchCountriesByRegion, searchCountries } from '../services/countryService';

// Get all countries
export const getAllCountries = async (req: Request, res: Response) => {
  try {
    const countries = await fetchAllCountries();
    res.json(countries);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'An unknown error occurred' });
    }
  }
};

// Get a country by code
export const getCountryByCode = async (req: Request, res: Response) => {
  const { code } = req.params;
  try {
    const country = await fetchCountryByCode(code);
    res.json(country);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'An unknown error occurred' });
    }
  }
};

// Get countries by region
export const getCountriesByRegion = async (req: Request, res: Response) => {
  const { region } = req.params;
  try {
    const countries = await fetchCountriesByRegion(region);
    res.json(countries);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'An unknown error occurred' });
    }
  }
};

// Search countries
export const searchForCountry = async (req: Request, res: Response) => {
  const { name, capital, region, timezone } = req.query;
  try {
    const countries = await searchCountries(name as string, capital as string, region as string, timezone as string);
    res.json(countries);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'An unknown error occurred' });
    }
  }
};
