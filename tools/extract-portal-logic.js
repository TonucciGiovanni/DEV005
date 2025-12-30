/**
 * extract-portal-logic.js
 * 
 * Extracts Custom JavaScript from Power Pages Multi-step Form Steps via Dataverse Web API.
 * 
 * Prerequisites:
 * 1. Azure AD App Registration with Dataverse permissions
 * 2. config.json with credentials (copy from config.template.json)
 * 
 * Usage:
 *   node tools/extract-portal-logic.js
 *   node tools/extract-portal-logic.js --form "Operational Readiness Form_New"
 *   node tools/extract-portal-logic.js --all-forms
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
let targetFormName = null;
let extractAllForms = false;

args.forEach((arg, i) => {
    if (arg === '--form' && args[i + 1]) {
        targetFormName = args[i + 1];
    }
    if (arg === '--all-forms') {
        extractAllForms = true;
    }
});

// Paths
const ROOT_DIR = path.join(__dirname, '..');
const CONFIG_PATH = path.join(__dirname, 'config.json');
const OUTPUT_DIR = path.join(ROOT_DIR, 'extracted');

/**
 * Loads configuration from config.json
 */
function loadConfig() {
    if (!fs.existsSync(CONFIG_PATH)) {
        console.error('❌ Configuration file not found: tools/config.json');
        console.error('   Copy config.template.json to config.json and fill in your credentials.');
        process.exit(1);
    }

    const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));

    // Validate required fields
    const required = ['dataverseUrl', 'tenantId', 'clientId', 'clientSecret'];
    const missing = required.filter(field => !config[field] || config[field].includes('YOUR_'));
    
    if (missing.length > 0) {
        console.error('❌ Missing or invalid configuration fields:', missing.join(', '));
        console.error('   Please update tools/config.json with your actual credentials.');
        process.exit(1);
    }

    return config;
}

/**
 * Gets an access token from Azure AD using Client Credentials flow
 */
async function getAccessToken(config) {
    return new Promise((resolve, reject) => {
        const tokenUrl = `https://login.microsoftonline.com/${config.tenantId}/oauth2/v2.0/token`;
        
        const params = new URLSearchParams({
            client_id: config.clientId,
            client_secret: config.clientSecret,
            scope: `${config.dataverseUrl}/.default`,
            grant_type: 'client_credentials'
        });

        const urlObj = new URL(tokenUrl);
        
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Content-Length': Buffer.byteLength(params.toString())
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    if (response.access_token) {
                        resolve(response.access_token);
                    } else {
                        reject(new Error(`Token error: ${response.error_description || JSON.stringify(response)}`));
                    }
                } catch (e) {
                    reject(new Error(`Failed to parse token response: ${data}`));
                }
            });
        });

        req.on('error', reject);
        req.write(params.toString());
        req.end();
    });
}

/**
 * Makes a Dataverse Web API request
 */
async function dataverseRequest(config, accessToken, endpoint) {
    return new Promise((resolve, reject) => {
        const baseUrl = config.dataverseUrl.replace(/\/$/, '');
        const url = `${baseUrl}/api/data/v9.2/${endpoint}`;
        
        const urlObj = new URL(url);
        
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname + urlObj.search,
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'OData-MaxVersion': '4.0',
                'OData-Version': '4.0',
                'Accept': 'application/json',
                'Prefer': 'odata.include-annotations="*"'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    if (res.statusCode >= 400) {
                        reject(new Error(`API Error ${res.statusCode}: ${data}`));
                        return;
                    }
                    const response = JSON.parse(data);
                    resolve(response);
                } catch (e) {
                    reject(new Error(`Failed to parse API response: ${data.substring(0, 500)}`));
                }
            });
        });

        req.on('error', reject);
        req.end();
    });
}

/**
 * Gets all multi-step forms
 */
async function getMultistepForms(config, accessToken) {
    console.log('📋 Fetching multi-step forms...');
    
    const endpoint = 'mspp_webforms?' + new URLSearchParams({
        '$select': 'mspp_webformid,mspp_name,mspp_startstep',
        '$orderby': 'mspp_name'
    }).toString();

    const response = await dataverseRequest(config, accessToken, endpoint);
    return response.value || [];
}

/**
 * Gets form steps for a specific multi-step form
 */
async function getFormSteps(config, accessToken, formId, formName) {
    console.log(`📝 Fetching form steps for "${formName}"...`);
    
    // Query form steps that belong to this multi-step form
    // The relationship is through mspp_webform lookup field
    // Note: Column names vary by environment - using safe subset
    const endpoint = 'mspp_webformsteps?' + new URLSearchParams({
        '$select': 'mspp_webformstepid,mspp_name,mspp_targetentitylogicalname,mspp_registerstartupscript',
        '$filter': `_mspp_webform_value eq '${formId}'`,
        '$orderby': 'mspp_name'
    }).toString();

    const response = await dataverseRequest(config, accessToken, endpoint);
    return response.value || [];
}

/**
 * Gets basic forms (entity forms) - alternative table name
 */
async function getBasicForms(config, accessToken) {
    console.log('📋 Fetching basic forms...');
    
    const endpoint = 'mspp_entityforms?' + new URLSearchParams({
        '$select': 'mspp_entityformid,mspp_name,mspp_entityname,mspp_registerstartupscript',
        '$filter': 'mspp_registerstartupscript ne null',
        '$orderby': 'mspp_name'
    }).toString();

    try {
        const response = await dataverseRequest(config, accessToken, endpoint);
        return response.value || [];
    } catch (e) {
        console.log('   (Basic forms query returned no results or error)');
        return [];
    }
}

/**
 * Processes and formats the extracted data
 */
function processFormSteps(formName, steps) {
    return {
        formName: formName,
        extractedAt: new Date().toISOString(),
        stepCount: steps.length,
        steps: steps.map((step, index) => ({
            stepId: step.mspp_webformstepid,
            name: step.mspp_name,
            stepNumber: index + 1,
            targetEntity: step.mspp_targetentitylogicalname,
            hasCustomJavaScript: !!step.mspp_registerstartupscript,
            customJavaScript: step.mspp_registerstartupscript || null,
            startupScript: step.mspp_registerstartupscript || null
        }))
    };
}

/**
 * Saves extracted data to file
 */
function saveExtractedData(data, filename) {
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    const filePath = path.join(OUTPUT_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`✅ Saved: ${path.relative(ROOT_DIR, filePath)}`);
    return filePath;
}

/**
 * Generates a summary report
 */
function generateSummaryReport(extractedData) {
    let report = `# Extracted Form Logic Summary\n\n`;
    report += `Generated: ${new Date().toISOString()}\n\n`;

    extractedData.forEach(form => {
        report += `## ${form.formName}\n\n`;
        report += `- Steps: ${form.stepCount}\n`;
        report += `- Steps with JavaScript: ${form.steps.filter(s => s.hasCustomJavaScript).length}\n\n`;

        if (form.steps.length > 0) {
            report += `| # | Step Name | Target Entity | Has JS |\n`;
            report += `|---|-----------|---------------|--------|\n`;
            
            form.steps.forEach(step => {
                report += `| ${step.stepNumber || '-'} | ${step.name} | ${step.targetEntity || '-'} | ${step.hasCustomJavaScript ? '✅' : '❌'} |\n`;
            });
            report += '\n';
        }

        // Show JavaScript snippets
        const stepsWithJs = form.steps.filter(s => s.hasCustomJavaScript);
        if (stepsWithJs.length > 0) {
            report += `### JavaScript Code\n\n`;
            stepsWithJs.forEach(step => {
                report += `#### ${step.name}\n\n`;
                report += '```javascript\n';
                report += step.customJavaScript;
                report += '\n```\n\n';
            });
        }
    });

    return report;
}

/**
 * Main extraction function
 */
async function extract() {
    console.log('🔧 Power Pages Form Logic Extractor');
    console.log('====================================\n');

    // Load config
    const config = loadConfig();
    targetFormName = targetFormName || config.multistepFormName;

    console.log(`🔗 Connecting to: ${config.dataverseUrl}`);
    
    // Get access token
    let accessToken;
    try {
        accessToken = await getAccessToken(config);
        console.log('✅ Authentication successful\n');
    } catch (error) {
        console.error('❌ Authentication failed:', error.message);
        console.error('\nTroubleshooting:');
        console.error('1. Verify your App Registration credentials are correct');
        console.error('2. Ensure the app has Dataverse permissions (user_impersonation)');
        console.error('3. Check if the app is granted admin consent');
        process.exit(1);
    }

    // Get multi-step forms
    let forms;
    try {
        forms = await getMultistepForms(config, accessToken);
        console.log(`   Found ${forms.length} multi-step form(s)\n`);
    } catch (error) {
        console.error('❌ Failed to fetch forms:', error.message);
        process.exit(1);
    }

    if (forms.length === 0) {
        console.log('⚠ No multi-step forms found in the environment.');
        return;
    }

    // Filter to target form if specified
    let formsToProcess = forms;
    if (targetFormName && !extractAllForms) {
        formsToProcess = forms.filter(f => 
            f.mspp_name.toLowerCase().includes(targetFormName.toLowerCase())
        );
        
        if (formsToProcess.length === 0) {
            console.log(`⚠ No forms found matching "${targetFormName}"`);
            console.log('\nAvailable forms:');
            forms.forEach(f => console.log(`   - ${f.mspp_name}`));
            return;
        }
    }

    // Extract form steps for each form
    const extractedData = [];

    for (const form of formsToProcess) {
        try {
            const steps = await getFormSteps(config, accessToken, form.mspp_webformid, form.mspp_name);
            const processed = processFormSteps(form.mspp_name, steps);
            extractedData.push(processed);

            console.log(`   ✓ ${form.mspp_name}: ${steps.length} steps, ${steps.filter(s => s.mspp_customjavascript).length} with JS`);
        } catch (error) {
            console.error(`   ✗ ${form.mspp_name}: ${error.message}`);
        }
    }

    if (extractedData.length === 0) {
        console.log('\n⚠ No data extracted.');
        return;
    }

    // Save extracted data
    console.log('\n📁 Saving extracted data...');

    // Save individual form data
    extractedData.forEach(form => {
        const safeName = form.formName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
        saveExtractedData(form, `${safeName}-steps.json`);
    });

    // Save combined data
    if (extractedData.length > 1) {
        saveExtractedData(extractedData, 'all-forms-steps.json');
    }

    // Generate and save summary report
    const report = generateSummaryReport(extractedData);
    const reportPath = path.join(OUTPUT_DIR, 'extraction-summary.md');
    fs.writeFileSync(reportPath, report, 'utf8');
    console.log(`✅ Saved: ${path.relative(ROOT_DIR, reportPath)}`);

    // Print summary
    console.log('\n📊 Extraction Summary:');
    console.log('======================');
    extractedData.forEach(form => {
        const jsCount = form.steps.filter(s => s.hasCustomJavaScript).length;
        console.log(`${form.formName}:`);
        console.log(`   - Total steps: ${form.stepCount}`);
        console.log(`   - Steps with JavaScript: ${jsCount}`);
        if (jsCount > 0) {
            form.steps.filter(s => s.hasCustomJavaScript).forEach(step => {
                const jsLength = step.customJavaScript ? step.customJavaScript.length : 0;
                console.log(`     • ${step.name} (${jsLength} chars)`);
            });
        }
    });

    console.log('\n✅ Extraction complete!');
    console.log(`\nNext steps:`);
    console.log(`1. Review the extracted JavaScript in: extracted/`);
    console.log(`2. Run: node tools/analyze-logic.js (coming next)`);
}

// Run
extract().catch(error => {
    console.error('\n❌ Extraction failed:', error.message);
    process.exit(1);
});

