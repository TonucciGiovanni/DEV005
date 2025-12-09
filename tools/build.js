/**
 * build.js
 * 
 * Build script for generating deployable web resources.
 * Combines core logic, adapters, configurations, and form handlers
 * into single files ready for deployment.
 * 
 * Usage:
 *   node tools/build.js                    # Build all
 *   node tools/build.js --target crm       # Build CRM only
 *   node tools/build.js --target portal    # Build Portal only
 *   node tools/build.js --watch            # Watch mode
 *   node tools/build.js --minify           # Minify output
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
    target: 'all',
    watch: false,
    minify: false,
    outputDir: 'dist'
};

args.forEach((arg, i) => {
    if (arg === '--target' && args[i + 1]) {
        options.target = args[i + 1];
    }
    if (arg === '--watch') {
        options.watch = true;
    }
    if (arg === '--minify') {
        options.minify = true;
    }
    if (arg === '--output' && args[i + 1]) {
        options.outputDir = args[i + 1];
    }
});

// Paths
const ROOT_DIR = path.join(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const DIST_DIR = path.join(ROOT_DIR, options.outputDir);
const CONFIG_DIR = path.join(SRC_DIR, 'config');
const FORMS_DIR = path.join(CONFIG_DIR, 'forms');

/**
 * Ensures a directory exists
 */
function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

/**
 * Reads a file and returns its contents
 */
function readFile(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

/**
 * Writes content to a file
 */
function writeFile(filePath, content) {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  ✓ Written: ${path.relative(ROOT_DIR, filePath)}`);
}

/**
 * Loads all JSON configuration files from a directory
 */
function loadJsonConfigs(dir) {
    const configs = {};
    
    if (!fs.existsSync(dir)) {
        return configs;
    }

    fs.readdirSync(dir).forEach(file => {
        if (file.endsWith('.json')) {
            const filePath = path.join(dir, file);
            const content = readFile(filePath);
            const configName = path.basename(file, '.json');
            
            try {
                configs[configName] = JSON.parse(content);
            } catch (e) {
                console.error(`  ✗ Error parsing ${file}:`, e.message);
            }
        }
    });

    return configs;
}

/**
 * Generates a JavaScript object literal from form configurations
 */
function generateFormConfigsCode(formsDir) {
    const configs = loadJsonConfigs(formsDir);
    const formConfigs = {};

    Object.entries(configs).forEach(([fileName, config]) => {
        if (config.formId) {
            formConfigs[config.formId] = config;
        }
    });

    return `var FormConfigurations = ${JSON.stringify(formConfigs, null, 2)};`;
}

/**
 * Generates shared rules code
 */
function generateSharedRulesCode(configDir) {
    const sharedRulesPath = path.join(configDir, 'shared-rules.json');
    
    if (fs.existsSync(sharedRulesPath)) {
        const content = readFile(sharedRulesPath);
        const rules = JSON.parse(content);
        
        // Remove documentation fields
        const cleanRules = {};
        Object.entries(rules).forEach(([key, value]) => {
            if (!key.startsWith('_')) {
                cleanRules[key] = value;
            }
        });

        return `var SharedRules = ${JSON.stringify(cleanRules, null, 2)};`;
    }

    return 'var SharedRules = {};';
}

/**
 * Builds the CRM web resource
 */
function buildCrm() {
    console.log('\n📦 Building CRM Web Resource...');

    const outputPath = path.join(DIST_DIR, 'crm', 'FormShowHideLogic.js');

    // Header
    const header = `/**
 * FormShowHideLogic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic Web Resource
 * 
 * Generated: ${new Date().toISOString()}
 * 
 * This file contains all show/hide logic for CRM forms.
 * Upload this as a Web Resource and attach to forms.
 * 
 * Event Handlers:
 *   OnLoad:   CrmFormHandler.onLoad
 *   OnChange: Automatically wired by OnLoad
 *   OnSave:   CrmFormHandler.onSave (optional)
 */

`;

    // Combine files in order
    const parts = [
        header,
        '// ============================================',
        '// CORE: Condition Evaluator',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'core', 'ConditionEvaluator.js')),
        '',
        '// ============================================',
        '// CORE: Rules Engine',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'core', 'RulesEngine.js')),
        '',
        '// ============================================',
        '// ADAPTER: CRM Form Context',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'adapters', 'CrmAdapter.js')),
        '',
        '// ============================================',
        '// CONFIGURATIONS: Form Rules',
        '// ============================================',
        generateFormConfigsCode(FORMS_DIR),
        '',
        '// ============================================',
        '// CONFIGURATIONS: Shared Rules',
        '// ============================================',
        generateSharedRulesCode(CONFIG_DIR),
        '',
        '// ============================================',
        '// MAIN: CRM Form Handler',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'main', 'CrmFormHandler.js')),
        ''
    ];

    let content = parts.join('\n');

    // Minify if requested
    if (options.minify) {
        try {
            const Terser = require('terser');
            const minified = Terser.minify(content, {
                compress: true,
                mangle: false // Keep function names for debugging
            });
            if (minified.code) {
                content = minified.code;
                console.log('  ✓ Minified');
            }
        } catch (e) {
            console.warn('  ⚠ Minification skipped (terser not installed)');
        }
    }

    writeFile(outputPath, content);

    // Generate TypeScript definitions
    generateCrmTypeDefinitions();

    return outputPath;
}

/**
 * Builds the Portal web resource
 */
function buildPortal() {
    console.log('\n📦 Building Portal Web Resource...');

    const outputPath = path.join(DIST_DIR, 'portal', 'FormShowHideLogic.js');

    const header = `/**
 * FormShowHideLogic.js
 * 
 * Power Pages (Portal) Show/Hide Logic
 * 
 * Generated: ${new Date().toISOString()}
 * 
 * This file contains all show/hide logic for Portal forms.
 * Include this script in your portal pages.
 * 
 * Usage:
 *   <script src="FormShowHideLogic.js"></script>
 *   <script>
 *     PortalFormHandler.initialize({ formId: 'your_form_id' });
 *   </script>
 */

`;

    const parts = [
        header,
        '// ============================================',
        '// CORE: Condition Evaluator',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'core', 'ConditionEvaluator.js')),
        '',
        '// ============================================',
        '// CORE: Rules Engine',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'core', 'RulesEngine.js')),
        '',
        '// ============================================',
        '// ADAPTER: Power Pages (jQuery/DOM)',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'adapters', 'PowerPagesAdapter.js')),
        '',
        '// ============================================',
        '// CONFIGURATIONS: Form Rules',
        '// ============================================',
        generateFormConfigsCode(FORMS_DIR),
        '',
        '// ============================================',
        '// CONFIGURATIONS: Shared Rules',
        '// ============================================',
        generateSharedRulesCode(CONFIG_DIR),
        '',
        '// ============================================',
        '// MAIN: Portal Form Handler',
        '// ============================================',
        readFile(path.join(SRC_DIR, 'main', 'PortalFormHandler.js')),
        ''
    ];

    let content = parts.join('\n');

    if (options.minify) {
        try {
            const Terser = require('terser');
            const minified = Terser.minify(content, {
                compress: true,
                mangle: false
            });
            if (minified.code) {
                content = minified.code;
                console.log('  ✓ Minified');
            }
        } catch (e) {
            console.warn('  ⚠ Minification skipped (terser not installed)');
        }
    }

    writeFile(outputPath, content);

    return outputPath;
}

/**
 * Generates TypeScript definitions for CRM
 */
function generateCrmTypeDefinitions() {
    const dtsContent = `/**
 * TypeScript definitions for FormShowHideLogic
 */

declare namespace CrmFormHandler {
    function onLoad(executionContext: Xrm.Events.EventContext): void;
    function onFieldChange(executionContext: Xrm.Events.EventContext, fieldName?: string): void;
    function onSave(executionContext: Xrm.Events.SaveEventContext): void;
    function refreshVisibility(): void;
    function getVisibilityStates(): VisibilityStates | null;
    function registerFormConfig(formId: string, config: FormConfiguration): void;
    function setDebugMode(enabled: boolean): void;
}

interface VisibilityStates {
    fields: Record<string, { visible: boolean; ruleId: string }>;
    sections: Record<string, { visible: boolean; ruleId: string }>;
    tabs: Record<string, { visible: boolean; ruleId: string }>;
}

interface FormConfiguration {
    formId: string;
    entityName: string;
    description?: string;
    version?: string;
    rules: Rule[];
}

interface Rule {
    id: string;
    description?: string;
    trigger?: {
        field: string | string[];
        events?: ('onload' | 'onchange' | 'onsave')[];
    };
    condition: Condition;
    actions: Action[];
    elseActions?: Action[];
}

interface Condition {
    type?: 'and' | 'or' | 'not';
    conditions?: Condition[];
    condition?: Condition;
    field?: string;
    operator?: string;
    value?: any;
}

interface Action {
    type: string;
    target?: string;
    visible?: boolean;
    required?: boolean | string;
    disabled?: boolean;
    value?: any;
    label?: string;
    message?: string;
    level?: string;
    notificationId?: string;
}
`;

    writeFile(path.join(DIST_DIR, 'crm', 'FormShowHideLogic.d.ts'), dtsContent);
}

/**
 * Generates a report of all configurations
 */
function generateConfigReport() {
    console.log('\n📊 Generating Configuration Report...');

    const formConfigs = loadJsonConfigs(FORMS_DIR);
    
    let report = `# Configuration Report\n\n`;
    report += `Generated: ${new Date().toISOString()}\n\n`;
    report += `## Summary\n\n`;
    report += `- Total Forms: ${Object.keys(formConfigs).length}\n`;
    
    let totalRules = 0;
    Object.values(formConfigs).forEach(config => {
        if (config.rules) {
            totalRules += config.rules.length;
        }
    });
    report += `- Total Rules: ${totalRules}\n\n`;

    report += `## Forms\n\n`;
    
    Object.entries(formConfigs).forEach(([fileName, config]) => {
        report += `### ${config.formId || fileName}\n\n`;
        report += `- Entity: ${config.entityName || 'N/A'}\n`;
        report += `- Description: ${config.description || 'N/A'}\n`;
        report += `- Version: ${config.version || 'N/A'}\n`;
        report += `- Rules: ${config.rules ? config.rules.length : 0}\n\n`;

        if (config.rules && config.rules.length > 0) {
            report += `| Rule ID | Description | Trigger Field |\n`;
            report += `|---------|-------------|---------------|\n`;
            config.rules.forEach(rule => {
                const trigger = rule.trigger ? 
                    (Array.isArray(rule.trigger.field) ? rule.trigger.field.join(', ') : rule.trigger.field) : 
                    'N/A';
                report += `| ${rule.id} | ${rule.description || ''} | ${trigger} |\n`;
            });
            report += '\n';
        }
    });

    writeFile(path.join(DIST_DIR, 'CONFIG_REPORT.md'), report);
}

/**
 * Main build function
 */
function build() {
    console.log('🔧 D365/Power Pages Show/Hide Logic Build');
    console.log('=========================================');
    console.log(`Target: ${options.target}`);
    console.log(`Minify: ${options.minify}`);
    console.log(`Output: ${options.outputDir}`);

    const startTime = Date.now();

    try {
        if (options.target === 'all' || options.target === 'crm') {
            buildCrm();
        }

        if (options.target === 'all' || options.target === 'portal') {
            buildPortal();
        }

        generateConfigReport();

        const duration = Date.now() - startTime;
        console.log(`\n✅ Build completed in ${duration}ms`);

    } catch (error) {
        console.error('\n❌ Build failed:', error.message);
        process.exit(1);
    }
}

/**
 * Watch mode
 */
function watch() {
    console.log('👀 Watching for changes...\n');

    try {
        const chokidar = require('chokidar');
        
        const watcher = chokidar.watch([
            path.join(SRC_DIR, '**/*.js'),
            path.join(CONFIG_DIR, '**/*.json')
        ], {
            ignoreInitial: true
        });

        watcher.on('change', (filePath) => {
            console.log(`\n📝 Changed: ${path.relative(ROOT_DIR, filePath)}`);
            build();
        });

        watcher.on('add', (filePath) => {
            console.log(`\n➕ Added: ${path.relative(ROOT_DIR, filePath)}`);
            build();
        });

    } catch (e) {
        console.warn('⚠ Watch mode requires chokidar. Install with: npm install chokidar');
        console.log('Running single build instead...');
    }
}

// Run
build();

if (options.watch) {
    watch();
}

