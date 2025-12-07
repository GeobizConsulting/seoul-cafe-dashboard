export const analyzeCafeData = (geoJson) => {
    if (!geoJson || !geoJson.features) return null;

    const features = geoJson.features;
    const totalCafes = features.length;

    // District distribution
    const districtCounts = {};
    features.forEach(feature => {
        // Assuming standard Seoul GeoJSON properties, adjust key if needed
        // Typically 'SIG_KOR_NM' or similar for district name if available in properties
        // Or we might need to rely on spatial join if district info isn't in properties.
        // For now, let's check common keys.
        const props = feature.properties || {};
        // Fallback: try to find a property that looks like a district name
        const district = props.SIG_KOR_NM || props.sgg_nm || props.district || 'Unknown';

        districtCounts[district] = (districtCounts[district] || 0) + 1;
    });

    const districtData = Object.entries(districtCounts)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

    return {
        totalCafes,
        districtData,
        topDistricts: districtData.slice(0, 5)
    };
};
