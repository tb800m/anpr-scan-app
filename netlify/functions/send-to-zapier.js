export async function handler(event, context) {
  const zapierUrl = "https://hooks.zapier.com/hooks/catch/2162219/u3za92q/";

  try {
    const response = await fetch(zapierUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: event.body
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Sent to Zapier" })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
}
