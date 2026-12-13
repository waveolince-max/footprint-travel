import { cities, spots } from '../data/places';
import type { Visits } from './types';
export const visitedInCity = (visits: Visits, cityId: string) => spots.filter(s=>s.cityId===cityId && visits[s.id]).length;
export const totalInCity = (cityId: string) => spots.filter(s=>s.cityId===cityId).length;
export const cityProgress = (visits: Visits, cityId: string) => totalInCity(cityId) ? Math.round(visitedInCity(visits,cityId)/totalInCity(cityId)*100) : 0;
export const visitedSpotCount = (visits: Visits) => spots.filter(s=>visits[s.id]).length;
export const visitedCityCount = (visits: Visits) => cities.filter(c=>visitedInCity(visits,c.id)>0).length;
