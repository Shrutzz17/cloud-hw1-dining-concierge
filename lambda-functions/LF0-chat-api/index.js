exports.handler = async (event) => {
    return {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "*"
        },
        body: JSON.stringify({
            messages: [
                {
                    type: "unstructured",
                    unstructured: {
                        text: "DiningSuggestionsIntent triggered successfully."
                    }
                }
            ]
        })
    };
};