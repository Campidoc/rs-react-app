import { useState, useEffect } from 'react';

interface CountryResponse {
  name: {
    common: string;
  };
}

export const useCountries = () => {
  const [countries, setCountries] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name')
      .then(res => res.json())
      .then((data: CountryResponse[]) => {
        const countryNames = data.map((c) => c.name.common).sort();
        setCountries(countryNames);
        setLoading(false);
      })
      .catch(() => {
        setCountries([ 'Russia', 'Poland', 'Germany', 'France', 'Belarus', 'USA']);
        setLoading(false);
      });
  }, []);

  return { countries, loading };
};