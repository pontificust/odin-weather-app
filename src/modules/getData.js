export const getData = async (apiKey, location = "london", unit) => {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=${apiKey}`;
        const response = await fetch(url);
        const {
            address, 
            currentConditions,
            days,
            description,
            timezone
        } = await response.json();
        return { address, currentConditions, days, description, timezone};
};