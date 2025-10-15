document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('changes-form');
    const checkboxContainer = document.getElementById('checkbox-container');
    const flowchartContainer = document.getElementById('flowchart-container');
    let testConfig;

    // Fetch and populate checkboxes
    fetch('flowchart.json')
        .then(response => response.json())
        .then(data => {
            testConfig = data;
            data.options.forEach(option => {
                const item = document.createElement('div');
                item.classList.add('checkbox-item');

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = option.toLowerCase().replace(/ /g, '-');
                checkbox.name = 'changes';
                checkbox.value = option;

                const label = document.createElement('label');
                label.htmlFor = checkbox.id;
                label.textContent = option;

                item.appendChild(checkbox);
                item.appendChild(label);
                checkboxContainer.appendChild(item);
            });
        })
        .catch(error => console.error('Error loading flowchart configuration:', error));

    // Handle form submission
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const selectedChanges = Array.from(form.elements.changes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        generateFlowchart(selectedChanges);
    });

    function generateFlowchart(selectedChanges) {
        const filteredTests = testConfig.tests.filter(test => {
            return test.triggers.includes('always') || test.triggers.some(trigger => selectedChanges.includes(trigger));
        });

        if (filteredTests.length === 0) {
            flowchartContainer.innerHTML = '<p>No tests required for the selected changes.</p>';
            return;
        }

        // Define styles for different trigger types
        const triggerStyles = {
            "Home Page": "fill:#f9f,stroke:#333,stroke-width:2px",
            "Blog Page": "fill:#ccf,stroke:#333,stroke-width:2px",
            "Product Page": "fill:#cfc,stroke:#333,stroke-width:2px",
            "Purchase Widget": "fill:#fcf,stroke:#333,stroke-width:2px",
            "Info Section": "fill:#ffc,stroke:#333,stroke-width:2px",
            "Product Hero": "fill:#cff,stroke:#333,stroke-width:2px",
            "Home Hero": "fill:#fcc,stroke:#333,stroke-width:2px",
            "Discount Functionality": "fill:#f99,stroke:#333,stroke-width:2px",
            "Bundle Functionality": "fill:#9f9,stroke:#333,stroke-width:2px",
            "always": "fill:#eee,stroke:#333,stroke-width:2px"
        };
        
        let graphDefinition = 'graph TD\n';
        graphDefinition += '    Start((Start)) --> ' + filteredTests[0].id + '\n';

        filteredTests.forEach((test, index) => {
            graphDefinition += `    ${test.id}["${test.description}"]\n`;
            if (index < filteredTests.length - 1) {
                graphDefinition += `    ${test.id} --> ${filteredTests[index + 1].id}\n`;
            } else {
                graphDefinition += `    ${test.id} --> End((End))\n`;
            }
            // Apply styles based on the first trigger
            const styleTrigger = test.triggers.find(t => t !== 'always') || 'always';
            if(triggerStyles[styleTrigger]) {
                graphDefinition += `    style ${test.id} ${triggerStyles[styleTrigger]}\n`;
            }
        });

        flowchartContainer.innerHTML = ''; // Clear previous flowchart
        const mermaidDiv = document.createElement('div');
        mermaidDiv.classList.add('mermaid');
        mermaidDiv.textContent = graphDefinition;
        flowchartContainer.appendChild(mermaidDiv);
        mermaid.init(undefined, mermaidDiv);
    }
});
