import { Router } from 'express';
import { getAllCountries, getCountryByCode, getCountriesByRegion, searchForCountry } from '../controllers/countryController';

const router = Router();

router.get('/countries', getAllCountries);
router.get('/countries/:code', getCountryByCode);
router.get('/countries/region/:region', getCountriesByRegion);
router.get('/countries/search', searchForCountry);

export default router;