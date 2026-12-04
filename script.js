// PASTE YOUR GOOGLE SHEETS PUBLISHED CSV URL HERE
    const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSrt-7SfUm5rSR5dPCY7Ldw_6wqcbCNeK7sXqMRmomWs9dUD-HyiX5sh54GrjNOErM3SiN5YeZXMLk0/pub?gid=1922690653&single=true&output=csv';

    const MONTHS_META = [
        { label: 'Nov 2025' }, { label: 'Des 2025' },
        { label: 'Jan 2026' }, { label: 'Feb 2026' }, { label: 'Mar 2026' }, { label: 'Apr 2026' },
        { label: 'May 2026' }, { label: 'Jun 2026' }, { label: 'Jul 2026' }, { label: 'Aug 2026' },
        { label: 'Sep 2026' }, { label: 'Oct 2026' }, { label: 'Nov 2026' }, { label: 'Des 2026' },
        { label: 'Jan 2027' }, { label: 'Feb 2027' }, { label: 'Mar 2027' }, { label: 'Apr 2027' },
        { label: 'May 2027' }, { label: 'Jun 2027' }, { label: 'Jul 2027' }, { label: 'Aug 2027' },
        { label: 'Sep 2027' }, { label: 'Oct 2027' }, { label: 'Nov 2027' }, { label: 'Des 2027' }
    ];

    const BAR_TYPES = {
        'app':       { cssClass: 'app',           label: 'Applications' },
        'reso':      { cssClass: 'reso',          label: 'Resolution' },
        'incor':     { cssClass: 'incor',         label: 'Incorporation' },
        'app-incor': { cssClass: 'app-incor',     label: 'Applications and Incorporation' },
        'app-reso':  { cssClass: 'reso app-reso', label: 'Resolution and applications' }
    };

    let currentStage = 'ALL';
    let currentRegion = 'ALL';

    document.addEventListener("DOMContentLoaded", loadCalendarData);

    async function loadCalendarData() {
        const tbody = document.getElementById('calendarBody');
        try {
            const response = await fetch(`${SHEET_CSV_URL}&t=${Date.now()}`);
            if (!response.ok) throw new Error('Network response failed');
            const csvText = await response.text();
            
            const rows = parseCSV(csvText);
            const dataRows = rows.slice(1).filter(r => r[0] && r[2]); 
            
            renderTable(dataRows);
            initTooltips();
            applyFilters();
        } catch (error) {
            console.error('Error loading Google Sheet:', error);
            tbody.innerHTML = `<tr><td colspan="29" class="text-center text-danger py-4">Failed to load calendar data. Please check the Google Sheet link.</td></tr>`;
        }
    }

    function renderTable(dataRows) {
        const tbody = document.getElementById('calendarBody');
        tbody.innerHTML = '';

        dataRows.forEach(cols => {
            const stage = (cols[0] || '').trim().toUpperCase();
            const region = (cols[1] || '').trim();
            const callName = (cols[2] || '').trim();
            const monthValues = cols.slice(3, 29).map(v => (v || '').trim().toLowerCase());

            const stageLower = stage.toLowerCase();
            const badgeClass = callName.startsWith('AXA Chairs') ? 'badge-upc' : `badge-${region.toLowerCase()}`;

            const tr = document.createElement('tr');
            tr.className = `stage-${stageLower}-row`;
            tr.setAttribute('data-stage', stage);
            tr.setAttribute('data-region', region);

            let rowHTML = `
                <td class="stage-${stageLower}-cell col-stage sticky-col-1">${escapeHTML(stage)}</td>
                <td class="col-region ${badgeClass} sticky-col-2">${escapeHTML(region)}</td>
                <td class="col-call sticky-col-3">${escapeHTML(callName)}</td>
            `;

            let i = 0;
            while (i < 26) {
                const status = monthValues[i];
                const config = BAR_TYPES[status];

                if (!config) {
                    rowHTML += '<td></td>';
                    i++;
                } else {
                    let span = 1;
                    while (i + span < 26 && monthValues[i + span] === status) {
                        span++;
                    }

                    const startLabel = MONTHS_META[i].label;
                    const endLabel = MONTHS_META[i + span - 1].label;
                    let tooltipText = '';

                    if (span === 26 && status === 'app') {
                        tooltipText = 'Applications open throughout the year';
                    } else if (span === 1) {
                        tooltipText = `${config.label} ${startLabel}`;
                    } else {
                        tooltipText = `${config.label} ${startLabel} - ${endLabel}`;
                    }

                    const colspanAttr = span > 1 ? ` colspan="${span}"` : '';
                    rowHTML += `<td${colspanAttr}><span class="call-bar ${config.cssClass}" data-bs-toggle="tooltip" title="${escapeHTML(tooltipText)}"></span></td>`;
                    i += span;
                }
            }

            tr.innerHTML = rowHTML;
            tbody.appendChild(tr);
        });
    }

    function parseCSV(text) {
        const rows = [];
        let row = [], cell = '', inQuotes = false;
        for (let i = 0; i < text.length; i++) {
            const char = text[i], next = text[i + 1];
            if (char === '"' && inQuotes && next === '"') {
                cell += '"'; i++;
            } else if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                row.push(cell); cell = '';
            } else if ((char === '\r' || char === '\n') && !inQuotes) {
                if (char === '\r' && next === '\n') i++;
                row.push(cell); rows.push(row);
                row = []; cell = '';
            } else {
                cell += char;
            }
        }
        if (cell.length > 0 || row.length > 0) {
            row.push(cell); rows.push(row);
        }
        return rows;
    }

  function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, tag => ({
            '&': '\u0026amp;',
            '<': '\u0026lt;',
            '>': '\u0026gt;',
            "'": '\u0026#39;',
            '"': '\u0026quot;'
        }[tag]));
    }

    function initTooltips() {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(el => new bootstrap.Tooltip(el));
    }

    function filterStage(stage, btnElement) {
        currentStage = stage;
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');
        applyFilters();
    }

    function filterRegion(region) {
        currentRegion = region;
        applyFilters();
    }

    function applyFilters() {
        const query = document.getElementById('searchInput').value.toLowerCase().trim();
        const rows = document.querySelectorAll('#calendarTable tbody tr');
        
        rows.forEach(row => {
            const rowStage = row.getAttribute('data-stage');
            const rowRegion = row.getAttribute('data-region');
            const callCell = row.querySelector('.col-call');
            if (!callCell) return;

            const callName = callCell.textContent.toLowerCase();
            const stageMatch = (currentStage === 'ALL' || rowStage === currentStage);
            const regionMatch = (currentRegion === 'ALL' || (currentRegion === 'Protocol' ? callName.includes('*') : rowRegion === currentRegion));
            const searchMatch = (query === '' || callName.includes(query));

            row.style.display = (stageMatch && regionMatch && searchMatch) ? '' : 'none';
        });
    }
