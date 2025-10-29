"use client";

import { useEffect } from 'react';
import { useDesktop } from '@/context/DesktopContext';
import { getPersonalizedMenuSuggestions } from '@/ai/flows/personalized-menu-suggestions';

const SANCTIONS_URL = 'https://wazzimagiygg.com/cidades_sancionadas.json';

export function useDesktopEffects() {
  const { addNotification, user, windowHistory } = useDesktop();

  useEffect(() => {
    const fetchIpAndLocation = async () => {
      try {
        const response = await fetch('https://ipinfo.io/json');
        if (!response.ok) throw new Error('Failed to fetch IP info');
        const data = await response.json();

        const ip = data.ip || 'N/A';
        const city = data.city || 'Unknown';
        const country = data.country || '';
        const locationString = `${city}, ${country}`;

        addNotification(`Your Public IP: <strong>${ip}</strong>`, 'info');
        addNotification(`Detected Location: ${locationString}`, 'info');

        checkSanctions(city, country);
        fetchAiSuggestions(locationString);
      } catch (error) {
        console.error("Error getting IP/location:", error);
        addNotification('Error: Failed to get IP address/location.', 'error');
      }
    };

    const checkSanctions = async (userCity: string, userCountry: string) => {
      try {
        const res = await fetch(SANCTIONS_URL);
        if (!res.ok) throw new Error('Failed to fetch sanctions list');
        const sanctionsData = await res.json();
        
        const cityFormatted = userCity.trim().toLowerCase();
        const countryFormatted = userCountry.trim().toLowerCase();

        const alertFound = sanctionsData.cidades_sancionadas.find((item: any) => 
            item.cidade.trim().toLowerCase() === cityFormatted || 
            item.cidade.trim().toLowerCase() === countryFormatted
        );

        if (alertFound) {
          const alertHTML = `
            🚨 Sanction Alert! 🚨<br/>Region with potentially sanctioned users.
            <br/>
            (Moderator: <strong>${alertFound.moderador}</strong>)
          `;
          addNotification(alertHTML, 'error');
        }
      } catch (error) {
        console.warn("Could not process sanctions JSON:", error);
      }
    };

    const fetchAiSuggestions = async (location: string) => {
        try {
            const suggestions = await getPersonalizedMenuSuggestions({
                location,
                browsingHistory: windowHistory.join(', ') || 'No activity yet.',
                firebaseData: `User: ${user.email}`,
            });

            if (suggestions?.suggestions.length > 0) {
              addNotification('<strong>AI Suggestions for you:</strong>', 'success');
              suggestions.suggestions.forEach(suggestion => {
                addNotification(`${suggestion.name}: ${suggestion.description}`, 'success');
              });
            }
        } catch (error) {
            console.error('Error fetching AI suggestions:', error);
            addNotification('Could not fetch AI suggestions at this time.', 'error');
        }
    }


    if(user) {
        fetchIpAndLocation();
    }
  }, [user]);
}
