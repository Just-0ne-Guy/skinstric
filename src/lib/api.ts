
const BASE_URL =
  "https://us-central1-api-skinstric-ai.cloudfunctions.net";

export async function submitUserInfo(
  name: string,
  location: string
) {
  const response = await fetch(`${BASE_URL}/skinstricPhaseOne`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      location,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit user information.");
  }

  return response.json();
}

export interface Demographics {
  race: Record<string, number>;
  age: Record<string, number>;
  gender: Record<string, number>;
}

export async function submitImage(
  image: string
): Promise<Demographics> {
  const base64 = image.includes(",")
    ? image.split(",")[1]
    : image;

  const response = await fetch(
    `${BASE_URL}/skinstricPhaseTwo`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: base64,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to analyze image.");
  }

  const result = await response.json();

  if (!result.data) {
    throw new Error("No demographic data returned.");
  }

  return result.data;
}
