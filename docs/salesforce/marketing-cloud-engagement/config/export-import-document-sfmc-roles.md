# Export, Import & Document MCE Roles

> Backup, clone, and move cross-account the Marketing Cloud Engagement roles. In seconds. Export and import a role between accounts, and back up the standard ones.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-14  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Backup, clone, and move cross-account the Marketing Cloud Engagement roles. In seconds.

While you get a set of standard user Roles in Marketing Cloud Engagement (formerly Salesforce Marketing Cloud), those are rarely enough. Instead, they are the base on which you can create custom-tailored solutions that align with your business architecture.

> **Note: You Should Know**
>
> The best way to work with Roles and Permissions in Marketing Cloud Engagement is to leverage standard roles and build on top of them with custom permissions/roles.

On top of that, standard Roles are silently changing from release to release as permissions come and go, so keeping track of them is crucial to have a clear picture of what your users can do.

Marketing Cloud Engagement doesn't make it easy. There is no option to clone existing Roles to serve as a starting point for a new custom one. There is no option to export and import them between MCE (Marketing Cloud Engagement) accounts. There is no option to create good documentation on them (unless you have a kink for super long print screens).

Here comes JavaScript and [Document Object Model (DOM)](https://mateuszdabrowski.pl/docs/js/js-dom/) to unlock all those scenarios.

Fear not - you don't have to be a developer to leverage it. I will describe everything step-by-step and share ready-to-use snippets with you. Let's dive in.

> **Note: You Should Know**
>
> When working with multiple roles or overlapping permissions, be sure to check what is the outcome on the user.
>
> Marketing Cloud Engagement goes with the most restrictive resulting permission possible:
>
> 1. If at least one permission (role-based or individual) is set to Deny - the user will **not** be able to use the feature.
> 2. If there is neither Allow nor Deny permission - the user will **not** be able to use the feature.
> 3. If there is at least one Allow permission and not even one Deny permission - the user will be able to use the feature.
>
> You can check the outcome by going to Setup > Users > Users > clicking checkbox next to a user > clicking Manage Roles > Edit Permissions. In this place, you can not only configure individual permissions but also, by expanding to the final permission level, check current result permission along with the source for that state.

## Where the magic happens

To start using those MCE Role-related, [DOM](https://mateuszdabrowski.pl/docs/js/js-dom/)-fueled solutions:

1. Go to MCE Setup » Users » Roles.
2. Click on the name of the Role you want to work with.
3. Click the `expand all` Button to see the whole permission tree for the Role.
4. Right-click any permission name within that tree and select `Inspect Element`.
5. This will open a Developer Console in a new part of your browser. Select the Console tab.
6. \[Optional] Click the trash icon visible in the top left or right of the Console (depending on the browser you use) to clean up the working space.
7. You are ready for the fun!

> **Note: You Should Know**
>
> If any of the solutions described later in this article doesn't work:
>
> 1. Inspect one of the permission names again (either with a right-click or using the aim icon visible on the top left side of the Console).
> 2. If above didn't help, refresh the page and go through the steps once more.

## Export & Import MCE Roles

Documenting Roles and Permissions is not easy. You cannot just copy-paste what you see, the HTML is a mess, and the indented names are not unique. Sure, you can print screen it, but that's a lot of checkboxes. And such images aren't accessible documentation. There is a better way.

I created a JavaScript snippet that will [loop](https://mateuszdabrowski.pl/docs/js/js-loops/) through all the checkboxes that you can see next to the permissions and:

- Save the permission name (for example, `View All Contacts`).
- Prefix it with all the parent permissions to get a full path (for example, `Contacts - Contact Builder - View All Contacts`).
- Capture the identifier of Allow and Deny (the importer reports when it changed).
- Capture the state of Allow and Deny (as a boolean).
- Output it to the Console as a single long CSV text.

To use it, go to the Role in Marketing Cloud Engagement setup and:

### Export MCE Role

[Access the Console](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/#where-the-magic-happens) and paste the below code:

```js
/**
 * MCE Roles V2 CSV Exporter
 * Pulls both human-readable permission path and the state of Allow/Deny checkboxes.
 * Outputs directly to the console for easy copying.
 */
function exportMergedV2ToConsole() {
    let csvRows = [['Index', 'PermissionPath', 'AllowID', 'DenyID', 'AllowValue', 'DenyValue']];

    // Use the Allow checkboxes as the anchor point
    let checkboxes = Array.from(document.querySelectorAll('input[id^="a_"]'));

    if (checkboxes.length === 0) {
        console.error("❌ No checkboxes found. Make sure you inspected element on the permissions page.");
        return;
    }

    // Sort logically by ID (a_1, a_2, etc.)
    checkboxes.sort((a, b) => parseInt(a.id.replace('a_', ''), 10) - parseInt(b.id.replace('a_', ''), 10));

    for (const allowInput of checkboxes) {
        const a_id = allowInput.id;
        const index = a_id.replace('a_', '');
        const d_id = `d_${index}`;
        const denyInput = document.getElementById(d_id);

        // --- ORIGINAL PATH TRAVERSAL LOGIC ---
        let nameElement = allowInput.closest('tr').querySelector('div.PermissionNameText');

        // Changed to textContent so it works on collapsed UI
        let permissionName = nameElement ? nameElement.textContent.trim() : "Unknown";

        let permissionContainer = allowInput.closest('table');
        do {
            permissionContainer = permissionContainer.parentElement.previousElementSibling;
            let permissionParentName = permissionContainer?.querySelector('div.PermissionNameText')?.textContent;
            if (permissionParentName) {
                permissionName = `${permissionParentName.trim()} - ${permissionName}`;
            }
        } while (permissionContainer && permissionContainer.id !== 'RolePanel');

        // Clean up whitespace and escape quotes for CSV
        permissionName = permissionName.replace(/[\n\r]+/g, ' ').replace(/\s{2,}/g, ' ');
        const escapedPath = permissionName.replace(/"/g, '""');

        csvRows.push([
            index,
            `"${escapedPath}"`,
            a_id,
            d_id,
            allowInput.checked.toString().toUpperCase(),
            (denyInput ? denyInput.checked : false).toString().toUpperCase()
        ]);
    }

    // --- CONSOLE OUTPUT ---
    const csvContent = csvRows.map(row => row.join(',')).join('\n');

    console.log(`✅ Success! Exported ${checkboxes.length} permissions.\n\n👇 Copy the CSV content below 👇\n\n`);
    console.log(csvContent);
}

exportMergedV2ToConsole();
```

Click enter to run it.

Save this long text in its entirety (either by clicking the Copy button below that block of text or by highlighting and copy-pasting all its content) - I recommend pushing it straight to a .csv file. You can than open it in Excel or Google Sheets to leverage the autoformatting and filtering capabilities.

Export to documentation done.

### Import MCE Role

Once you have your Role export saved, go to the new Role. It can be either an existing Role you want to overwrite or a new Role (in the same or different MCE account).

[Access the Console](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/#where-the-magic-happens) and paste the below code - be sure to update `const csvData` with your CSV output from the export script:

```js
/**
 * MCE Roles V2 CSV Importer
 * Takes the CSV text generated by the exporter and applies the exact Allow/Deny states.
 * Finds each permission by its full path, as a Release that adds a permission shifts the checkbox IDs below it.
 */
// 👇 1. PASTE YOUR ENTIRE CSV OUTPUT BETWEEN THE BACKTICKS BELOW 👇
const csvData = `PASTE_YOUR_CSV_OUTPUT_HERE`;

// 👇 2. DO NOT CHANGE ANYTHING BELOW THIS LINE. PASTE IT ALL INTO THE CONSOLE. 👇
function importMergedV2Console(csvText) {
    if (csvText === 'PASTE_YOUR_CSV_OUTPUT_HERE' || csvText.trim() === '') {
        console.error("❌ You forgot to paste your CSV data into the 'csvData' variable!");
        return;
    }

    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');

    if (!lines[0].includes('AllowID')) {
        console.error("❌ Invalid data format. Make sure you included the header row from the export.");
        return;
    }

    const pageCheckboxes = Array.from(document.querySelectorAll('input[id^="a_"]'));

    if (pageCheckboxes.length === 0) {
        console.error("❌ No checkboxes found. Make sure you inspected element on the permissions page.");
        return;
    }

    pageCheckboxes.sort((a, b) => parseInt(a.id.replace('a_', ''), 10) - parseInt(b.id.replace('a_', ''), 10));

    // A few paths appear twice in the tree, so each path keeps its checkboxes in page order
    const pagePermissions = new Map();
    for (const allowInput of pageCheckboxes) {
        const path = getPermissionPath(allowInput);
        if (!pagePermissions.has(path)) {
            pagePermissions.set(path, []);
        }
        pagePermissions.get(path).push(allowInput);
    }

    console.log("🚀 Starting Import...");

    let appliedCount = 0;
    let shiftedCount = 0;
    const matchedCheckboxes = new Set();
    const missingPermissions = [];

    lines.slice(1).forEach((line) => {
        const columns = parseCSVLine(line);
        if (columns.length < 6) return;

        const path = columns[1];
        const csvAllowID = columns[2];
        const targetAllow = columns[4].toUpperCase() === 'TRUE';
        const targetDeny = columns[5].toUpperCase() === 'TRUE';

        const allowCheckbox = pagePermissions.get(path)?.shift();

        if (!allowCheckbox) {
            missingPermissions.push({ ID: csvAllowID, Path: path });
            return;
        }

        matchedCheckboxes.add(allowCheckbox);
        if (allowCheckbox.id !== csvAllowID) {
            shiftedCount++;
        }

        const denyCheckbox = document.getElementById(allowCheckbox.id.replace('a_', 'd_'));

        // Rows follow the tree order, so if a click on a parent also changes its children, their own rows come later and fix it
        if (allowCheckbox.checked !== targetAllow) {
            allowCheckbox.click();
        }

        if (denyCheckbox && denyCheckbox.checked !== targetDeny) {
            denyCheckbox.click();
        }

        appliedCount++;
    });

    const newPermissions = pageCheckboxes
        .filter(checkbox => !matchedCheckboxes.has(checkbox))
        .map(checkbox => ({ ID: checkbox.id, Path: getPermissionPath(checkbox) }));

    console.log(`✅ Import Complete! Successfully processed ${appliedCount} permissions.`);

    if (shiftedCount > 0) {
        console.log(`ℹ️ ${shiftedCount} permissions have a different checkbox ID than in your CSV. They were matched by their path, so no action needed.`);
    }

    if (missingPermissions.length > 0) {
        console.warn(`⚠️ ${missingPermissions.length} permissions from your CSV could not be found on this page.`);
        console.log("👇 List of Missing Permissions 👇");
        console.table(missingPermissions);
    }

    if (newPermissions.length > 0) {
        console.warn(`⚠️ ${newPermissions.length} permissions on this page are not in your CSV and were left unchanged.`);
        console.log("👇 List of New Permissions 👇");
        console.table(newPermissions);
    }
}

// Builds the same "Parent - Child - Permission" path as the exporter, so the two can be compared
function getPermissionPath(allowInput) {
    let nameElement = allowInput.closest('tr').querySelector('div.PermissionNameText');
    let permissionName = nameElement ? nameElement.textContent.trim() : "Unknown";

    let permissionContainer = allowInput.closest('table');
    do {
        permissionContainer = permissionContainer.parentElement.previousElementSibling;
        let permissionParentName = permissionContainer?.querySelector('div.PermissionNameText')?.textContent;
        if (permissionParentName) {
            permissionName = `${permissionParentName.trim()} - ${permissionName}`;
        }
    } while (permissionContainer && permissionContainer.id !== 'RolePanel');

    return permissionName.replace(/[\n\r]+/g, ' ').replace(/\s{2,}/g, ' ');
}

// Helper to safely parse CSV rows with commas and "" (the exporter's escaped quote) inside quoted paths
function parseCSVLine(text) {
    const columns = [''];
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '"' && inQuotes && text[i + 1] === '"') {
            columns[columns.length - 1] += '"';
            i++;
        } else if (c === '"') {
            inQuotes = !inQuotes;
        } else if (c === ',' && !inQuotes) {
            columns.push('');
        } else {
            columns[columns.length - 1] += c;
        }
    }
    return columns.map(column => column.trim());
}

// Execute the importer
importMergedV2Console(csvData);
```

It will [loop](https://mateuszdabrowski.pl/docs/js/js-loops/) through all the permissions from your export, find each one on the page by its full path, and update its Allow and Deny state to the one from your export.

> **Note: You Should Know**
>
> The importer matches permissions by their full path, not by the checkbox ID. MCE numbers the checkboxes by their position in the permission tree, and a Release that adds a permission shifts the ID of every permission below it.
>
> When four Custom Domains permissions arrived after my June 2026 export, 385 permissions got new IDs. An import by ID gives each of them the Allow and Deny state of the permission four rows below it in the export, with no warning. Restoring my June backup of Marketing Cloud Administrator that way would get 144 of them wrong.

Your export and the target Role don't have to match one to one:

- If the page has permissions that are not in your export (for example, a Release added them after you exported), they stay unchanged. The Console lists them with their full path, and you can set them manually.
- If your export has permissions that are not on the page (for example, renamed or removed in a Release), they are skipped. The Console lists them as well.

That's it. You cloned a Role.

> **Note: Legacy Importer**
>
> This is legacy export/import approach with cryptic .json files that - while not really readable - enabled you to revert your Standard Roles to their out-of-the-box version. Now done by new [Roles Backup v2](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/#export--import-mce-roles).
>
> ### \[Legacy] Export MCE Role
>
> [Access the Console](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/#where-the-magic-happens) and paste the below code:
>
> ```js title="Export MCE role"
> let permissionsExport = {};
> for (const permission of document.querySelectorAll('input[type="checkbox"]')) {
>     permissionsExport[permission.id] = permission.checked;
> };
> console.log(JSON.stringify(permissionsExport));
> ```
>
> Click enter to run it and save the output text (either by highlighting and copy-pasting or by right-clicking in an empty space within the Console row and clicking `Copy Selected`). It should start with `{` and end with `}`.
>
> ### \[Legacy] Import MCE Role
>
> Once you have your Role export saved, go to the new Role. It can be either an existing Role you want to overwrite or a new Role (in the same or different MCE account).
>
> [Access the Console](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/#where-the-magic-happens) and paste the below code:
>
> ```js {1} title="Import MCE role"
> let permissionsImport = {}; // replace {} with the object copied from Export script output
> for (const [permissionId, permissionStatus] of Object.entries(permissionsImport)) {
>     document.getElementById(permissionId).checked = permissionStatus;
> }
> ```
>
> Change the `{}` in the first line with the export text you saved and click enter to run it. That's it. You cloned a Role.

## Backup of Standard Roles

As the default System Roles permissions in Marketing Cloud Engagement can be edited freely and [currently there is no easy way to revert those changes](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ideas/#restore-default-permissions-for-mce-standard-system-roles), I created a backup repository for you with all out-of-the-box configurations.

[MCE Roles Backup](https://github.com/MateuszDabrowski/SFMC-roles-backup)
