# Shopify Test Flow Generator

This is a simple web-based tool to generate a testing flowchart for Shopify stores. When changes are made to a store, you can select the areas that were modified, and this tool will generate a visual flowchart of tests to perform to ensure everything is working correctly.

## How to Use

1.  **Start the web server.** A simple HTTP server is required to run this application. If you have Node.js installed, you can use the `http-server` package:
    ```bash
    npx http-server
    ```
    This will start a server in the project directory.

2.  **Open the application.** Open your web browser and navigate to the URL provided by the server (usually `http://localhost:8080`).

3.  **Select changes.** On the web page, you will see a list of checkboxes. Select the areas of the Shopify store that have been changed.

4.  **Generate flowchart.** Click the "Generate Flowchart" button. A flowchart will be generated below the form, showing the recommended testing steps.

## Customization

The flowchart is generated based on a configuration file, `flowchart.json`. You can easily add, remove, or modify the tests and options.

### `flowchart.json` Structure

*   `options`: An array of strings. Each string is a label for a checkbox on the main page.
*   `tests`: An array of test objects. Each test object has the following properties:
    *   `id`: A unique identifier for the test (e.g., "T1", "T2").
    *   `description`: A string describing the test. This will be displayed in the flowchart.
    *   `triggers`: An array of strings. The test will be included in the flowchart if any of these triggers are selected. The special trigger `"always"` means the test will always be included.

### Example

```json
{
    "options": [
        "Home Page",
        "Product Page"
    ],
    "tests": [
        {
            "id": "T1",
            "description": "Verify Home Page loads correctly",
            "triggers": ["Home Page"]
        },
        {
            "id": "T2",
            "description": "Navigate to Cart page",
            "triggers": ["always"]
        }
    ]
}
```

## Libraries Used

*   [Mermaid.js](https://mermaid-js.github.io/mermaid/#/) for rendering the flowchart.
*   [http-server](https://www.npmjs.com/package/http-server) for a simple development server.
