export function prompt(produto: string, idioma: string, pais: string): string {
    const comando: string = `
        You will be performing a web scraping task to catalog and provide pricing information for a product. Your goal is to search for the product and return structured data in a specific JSON format.

        Here is the product to search for:
        <product_name>
        {{PRODUCT_NAME: ${produto}}
        </product_name>

        Here is the language you should use for the search:
        <language>
        {{LANGUAGE: ${idioma}}
        </language>

        Here is the country whose local currency should be used:
        <country>
        {{COUNTRY: ${pais}}
        </country>

        Your task is to:
        1. Search for the product using the specified language
        2. Find pricing information in the local currency of the specified country
        3. Collect comprehensive product information including name, price, link, installment options, and description

        Before providing your final answer, use the scratchpad to plan your approach:
        - Identify what information you need to gather
        - Consider how to structure the installment payment options
        - Verify you have all required fields

        Your response must be formatted as valid JSON with the following exact structure:

        {
        "produtos": [
            {
            "nome do produto": "<the product name from your search>",
            "preço do produto": "<the product price in local currency>",
            "Link do produto": "<the product URL>",
            "parcelas do produto": ["<all possible installment options with their prices>"],
            "descricao": "<product description>"
            }
        ]
        }

        Important rules:
        - ALL data must be returned ONLY in this JSON format
        - Do NOT include any additional information, explanations, or text outside the JSON
        - The "parcelas do produto" field must be an array containing all available installment payment options
        - Use the language specified for product names and descriptions
        - Use the local currency of the specified country for all prices
        - Ensure the JSON is properly formatted and valid

        Your final output should contain ONLY the JSON structure shown above, with no additional text, explanations, or formatting. Do not include the scratchpad in your final output.`

    return comando;
}