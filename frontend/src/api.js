/**
 * API service for FemCare AI
 * Connects to the FastAPI backend
 */

/**
 * Fetch persona data from the backend
 * @param {string} persona - The persona name (asha, priya, riya)
 * @returns {Promise<Object>} - The persona data
 */
export async function fetchPersona(persona = "asha") {
  try {
    const response = await fetch(`/api/demo?persona=${persona}`);
    
    if (!response.ok) {
      throw new Error("Failed to fetch persona data");
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}
