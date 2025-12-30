/**
 * get-entity-fields.js
 * 
 * Queries Dataverse to get all fields for an entity.
 * Helps identify field names for CRM script configuration.
 * 
 * Usage:
 *   node tools/get-entity-fields.js dfsa_oprformmaterial
 *   node tools/get-entity-fields.js dfsa_oprformmaterial --search signature
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Parse arguments
const args = process.argv.slice(2);
const entityName = args[0] || 'dfsa_oprformmaterial';
let searchTerm = null;

args.forEach((arg, i) => {
    if (arg === '--search' && args[i + 1]) {
        searchTerm = args[i + 1].toLowerCase();
    }
});

// Load config
const CONFIG_PATH = path.join(__dirname, 'config.json');

function loadConfig() {
    if (!fs.existsSync(CONFIG_PATH)) {
        console.error('❌ config.json not found');
        process.exit(1);
    }
    return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
}

async function getAccessToken(config) {
    return new Promise((resolve, reject) => {
        const params = new URLSearchParams({
            client_id: config.clientId,
            client_secret: config.clientSecret,
            scope: `${config.dataverseUrl}/.default`,
            grant_type: 'client_credentials'
        });

        const urlObj = new URL(`https://login.microsoftonline.com/${config.tenantId}/oauth2/v2.0/token`);
        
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
                const response = JSON.parse(data);
                if (response.access_token) {
                    resolve(response.access_token);
                } else {
                    reject(new Error(response.error_description || 'Token error'));
                }
            });
        });

        req.on('error', reject);
        req.write(params.toString());
        req.end();
    });
}

async function getEntityMetadata(config, accessToken, entityName) {
    return new Promise((resolve, reject) => {
        const baseUrl = config.dataverseUrl.replace(/\/$/, '');
        const endpoint = `/api/data/v9.2/EntityDefinitions(LogicalName='${entityName}')/Attributes?$select=LogicalName,DisplayName,AttributeType,SchemaName`;
        const url = `${baseUrl}${endpoint}`;
        
        const urlObj = new URL(url);
        
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname + urlObj.search,
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'OData-MaxVersion': '4.0',
                'OData-Version': '4.0',
                'Accept': 'application/json'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode >= 400) {
                    reject(new Error(`API Error ${res.statusCode}: ${data.substring(0, 500)}`));
                    return;
                }
                resolve(JSON.parse(data));
            });
        });

        req.on('error', reject);
        req.end();
    });
}

async function main() {
    console.log('🔍 Entity Field Finder');
    console.log('======================\n');
    console.log(`Entity: ${entityName}`);
    if (searchTerm) {
        console.log(`Search: "${searchTerm}"`);
    }
    console.log('');

    const config = loadConfig();
    
    console.log('🔗 Connecting to Dataverse...');
    const accessToken = await getAccessToken(config);
    console.log('✅ Connected\n');

    console.log('📋 Fetching entity metadata...');
    const metadata = await getEntityMetadata(config, accessToken, entityName);
    
    let fields = metadata.value || [];
    console.log(`Found ${fields.length} total fields\n`);

    // Filter by search term if provided
    if (searchTerm) {
        fields = fields.filter(f => {
            const logicalName = (f.LogicalName || '').toLowerCase();
            const displayName = (f.DisplayName?.UserLocalizedLabel?.Label || '').toLowerCase();
            return logicalName.includes(searchTerm) || displayName.includes(searchTerm);
        });
        console.log(`Filtered to ${fields.length} fields matching "${searchTerm}"\n`);
    }

    // Sort by logical name
    fields.sort((a, b) => (a.LogicalName || '').localeCompare(b.LogicalName || ''));

    // Display results
    console.log('📊 Fields:');
    console.log('='.repeat(100));
    console.log('| Logical Name'.padEnd(55) + '| Display Name'.padEnd(35) + '| Type'.padEnd(15) + '|');
    console.log('='.repeat(100));

    fields.forEach(field => {
        const logicalName = (field.LogicalName || '').padEnd(53);
        const displayName = (field.DisplayName?.UserLocalizedLabel?.Label || '').substring(0, 33).padEnd(33);
        const attrType = (field.AttributeType || '').padEnd(13);
        console.log(`| ${logicalName}| ${displayName}| ${attrType}|`);
    });

    console.log('='.repeat(100));

    // Look specifically for fields mentioned in the Portal code
    console.log('\n🎯 Fields from Portal Code:');
    console.log('-'.repeat(60));
    
    const portalFields = [
        'cr5f7_sig_alternativelyisanuploadedfilecontaini',
        'uploadsignature'
    ];

    portalFields.forEach(pf => {
        const found = fields.find(f => 
            f.LogicalName?.toLowerCase().includes(pf.toLowerCase()) ||
            f.DisplayName?.UserLocalizedLabel?.Label?.toLowerCase().includes(pf.toLowerCase())
        );
        if (found) {
            console.log(`✅ "${pf}" → ${found.LogicalName} (${found.AttributeType})`);
        } else {
            console.log(`❓ "${pf}" → Not found directly, searching similar...`);
            // Search for similar
            const similar = fields.filter(f => {
                const ln = f.LogicalName?.toLowerCase() || '';
                const dn = (f.DisplayName?.UserLocalizedLabel?.Label || '').toLowerCase();
                return ln.includes('signature') || ln.includes('upload') || 
                       dn.includes('signature') || dn.includes('upload');
            });
            similar.forEach(s => {
                console.log(`   Possible: ${s.LogicalName} - "${s.DisplayName?.UserLocalizedLabel?.Label || ''}" (${s.AttributeType})`);
            });
        }
    });
}

main().catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
});

