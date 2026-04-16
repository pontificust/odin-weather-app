export const getData = async (apiKey, location = "london") => {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${apiKey}`;
    const response = await fetch(url);
    const {
        address, 
        currentConditions,
        days,
        description,
        timezone
    } = await response.json();
    console.log({ address, currentConditions, days, description, timezone});
};