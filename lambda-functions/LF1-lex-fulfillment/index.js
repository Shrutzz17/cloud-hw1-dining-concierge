exports.handler = async (event) => {

    console.log("Received event:", JSON.stringify(event));

    const cuisine = event.sessionState.intent.slots.Cuisine.value.interpretedValue;

    const restaurants = {
        Italian: [
            "Mario's Pizza",
            "Bella Roma",
            "Pasta Palace"
        ],
        Chinese: [
            "Golden Dragon",
            "Panda Garden",
            "Red Lantern"
        ],
        Mexican: [
            "El Toro",
            "Taco Fiesta",
            "Casa Mexicana"
        ]
    };

    const selected = restaurants[cuisine] || [
        "Local Bistro",
        "City Diner",
        "Food Corner"
    ];

    const message = `Here are some ${cuisine} restaurants:\n1. ${selected[0]}\n2. ${selected[1]}\n3. ${selected[2]}`;

    return {
        sessionState: {
            dialogAction: {
                type: "Close"
            },
            intent: {
                name: event.sessionState.intent.name,
                state: "Fulfilled"
            }
        },
        messages: [
            {
                contentType: "PlainText",
                content: message
            }
        ]
    };
};