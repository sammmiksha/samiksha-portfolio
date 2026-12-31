import { createContext, useContext } from 'react';

// { season: 'spring'|'summer'|'monsoon'|'winter', isAuto: boolean,
//   setSeason(id), setAuto() }
export const SeasonContext = createContext(null);

export const useSeason = () => useContext(SeasonContext);
