const API_URL = "http://localhost:5120/";
//const API_URL = "https://antiexpressbackend.onrender.com/";

export async function callApi<T>(endpoint: string, options: any = {}): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    // Handle HTTP errors
    if (!response.ok) {
      const contentType = response.headers.get("content-type");

      let errorData;

      if (contentType?.includes("application/json")) {
        errorData = await response.json();
      } else {
        errorData = await response.text();
      }

      throw { status: response.status, data: errorData };
    }

    return await response.json();
  } catch (error: any) {
    if (error.status) throw error;
    throw { status: 0, data: "Network error. Unable to reach server." };
  }
}
