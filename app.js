const communities = [
    {
        id: "coastal",
        name: "Coastal Fishing Hamlet",
        summary: "High wind exposure, salt corrosion risk, and fast-moving evacuations for households with rooftop solar.",
        riskStats: [
            { title: "Storm risk", value: "High", level: "error" },
            { title: "Expected wind", value: "110 km/h gusts", level: "warning" },
            { title: "Battery elevation", value: "1 of 3 racks raised", level: "warning" },
            { title: "Backup readiness", value: "Essential loads only", level: "active" }
        ],
        readinessTasks: [
            {
                title: "Secure solar panel frames",
                dueDate: "T-72 hours",
                priority: "high",
                location: "Every rooftop array",
                description: "Tighten clamps, inspect loose rails, and remove nearby flying debris before winds increase."
            },
            {
                title: "Raise battery storage above splash level",
                dueDate: "T-48 hours",
                priority: "high",
                location: "Indoor battery corners",
                description: "Move storage units onto dry platforms and keep clear airflow around the rack."
            },
            {
                title: "Practice safe charge-controller shutdown",
                dueDate: "T-24 hours",
                priority: "medium",
                location: "Home energy cabinet",
                description: "Review the shutoff order: isolate loads, switch off controller, then label disconnected wiring."
            }
        ],
        timeline: [
            { icon: "🕒", title: "T-72 hours", detail: "Check rooftop bolts, panel brackets, and cable ties while access is still safe." },
            { icon: "🔋", title: "T-48 hours", detail: "Charge batteries fully, move mobile power banks indoors, and elevate storage." },
            { icon: "⚠️", title: "T-24 hours", detail: "Complete safe shutdown walkthrough and pack radios, lamps, phone cables, and dry bags." },
            { icon: "🏠", title: "Landfall", detail: "Switch to battery-backup mode and keep only essential loads running." }
        ],
        resources: [
            { icon: "📘", title: "Storm-ready solar checklist", meta: "Printable one-page guide" },
            { icon: "🎥", title: "How to isolate a charge controller safely", meta: "6 min walkthrough" },
            { icon: "📦", title: "Emergency backup kit list", meta: "Phones, lamps, radio, dry storage" }
        ],
        checklist: [
            { icon: "🔩", title: "Hardware first", body: "Inspect frame anchors and replace any missing bolts before rainfall begins." },
            { icon: "🪫", title: "Protect the battery", body: "Keep batteries away from pooled water and mark a dry relocation point indoors." },
            { icon: "🔌", title: "Label the shutdown sequence", body: "Post a simple 3-step shutdown note near the controller for any family member." }
        ],
        backupProfile: {
            reserve: "4.8 kWh available",
            solarForecast: "Low recharge until winds pass",
            modeNote: "Prioritize lighting, phone charging, radio, and one fan only.",
            supportLocations: [
                { name: "Ward Committee Hall", type: "Shelter", distance: "0.8 km", note: "Open overnight with charging sockets" },
                { name: "Community Boat House", type: "Charging point", distance: "1.1 km", note: "Shared DC charging and radio relay" },
                { name: "Primary School Annex", type: "Safe gathering space", distance: "1.4 km", note: "Dry indoor waiting area" }
            ],
            backupPlans: [
                { title: "Rotate phone charging by household", tag: "Low draw", body: "Charge one device at a time to extend reserve through the night." },
                { title: "Move to shared lantern stations", tag: "Community plan", body: "Use the ward lantern pool instead of powering extra household bulbs." },
                { title: "Keep radio on scheduled check-ins", tag: "Communications", body: "Switch on the radio during agreed update windows rather than continuously." }
            ]
        }
    },
    {
        id: "delta",
        name: "River Delta Village",
        summary: "Floodwater rises faster than wind damage, so safe battery elevation and wiring isolation are the main concerns.",
        riskStats: [
            { title: "Storm risk", value: "Medium-high", level: "warning" },
            { title: "Expected rainfall", value: "220 mm / 24h", level: "warning" },
            { title: "Battery elevation", value: "2 of 3 racks raised", level: "active" },
            { title: "Backup readiness", value: "Mobile loads prepared", level: "active" }
        ],
        readinessTasks: [
            {
                title: "Move battery storage above expected flood line",
                dueDate: "T-72 hours",
                priority: "high",
                location: "Household storage shelves",
                description: "Raise batteries, backup lamps, and spare cables at least one platform above floor level."
            },
            {
                title: "Seal low wiring entry points",
                dueDate: "T-48 hours",
                priority: "medium",
                location: "Wall penetrations and conduit",
                description: "Bundle exposed wires, seal loose conduit ends, and keep water away from controller boxes."
            },
            {
                title: "Prepare non-solar fallback charging",
                dueDate: "T-24 hours",
                priority: "medium",
                location: "Family emergency kit",
                description: "Pack fully charged power banks and identify the nearest community charging site."
            }
        ],
        timeline: [
            { icon: "📋", title: "T-72 hours", detail: "Move storage and tools upward before floodwater blocks access to lower rooms." },
            { icon: "🧵", title: "T-48 hours", detail: "Bundle and label critical wiring so volunteers can inspect it quickly after the storm." },
            { icon: "📻", title: "T-24 hours", detail: "Test radio, charge phones, and keep one waterproof light with each family member." },
            { icon: "🌧️", title: "Landfall", detail: "Disconnect non-essential appliances and run only lights, phones, and communications." }
        ],
        resources: [
            { icon: "📘", title: "Flood-safe battery storage guide", meta: "Indoor placement and spacing" },
            { icon: "🧰", title: "Water ingress inspection card", meta: "Visual checks for wiring and boxes" },
            { icon: "🗺️", title: "Shared charging route plan", meta: "Walking access during floodwater" }
        ],
        checklist: [
            { icon: "⬆️", title: "Lift early", body: "Move batteries, adapters, and radios before floodwater makes lifting unsafe." },
            { icon: "🪪", title: "Tag each cable", body: "Simple cable labels reduce reconnect errors after emergency disconnection." },
            { icon: "🧯", title: "Keep a dry isolation zone", body: "Mark one indoor corner for battery storage, radios, and emergency controls." }
        ],
        backupProfile: {
            reserve: "5.6 kWh available",
            solarForecast: "Possible recharge after 10:00 if clouds clear",
            modeNote: "Keep enough reserve for two lighting cycles and overnight phone access.",
            supportLocations: [
                { name: "Flood Relief Post", type: "Shelter", distance: "0.5 km", note: "Priority access for elderly households" },
                { name: "Village Clinic", type: "Charging point", distance: "0.9 km", note: "Medical charging and emergency lighting" },
                { name: "Youth Union Hall", type: "Community hub", distance: "1.2 km", note: "Volunteer registration and information desk" }
            ],
            backupPlans: [
                { title: "Charge during daylight windows only", tag: "Battery saving", body: "Use the shortest daylight charging window to top up phones and radios." },
                { title: "Group households by one radio", tag: "Shared access", body: "Reduce duplicate load by assigning one radio to a small cluster of homes." },
                { title: "Hold one dry reserve bank", tag: "Contingency", body: "Keep one power bank untouched for late-night emergency calls." }
            ]
        }
    },
    {
        id: "highland",
        name: "Highland Community Cluster",
        summary: "Roof integrity and landslide-related access are the main issues, so households need pre-positioned repair kits and clear fallback routes.",
        riskStats: [
            { title: "Storm risk", value: "Medium", level: "warning" },
            { title: "Road access", value: "Fragile after heavy rain", level: "error" },
            { title: "Roof bracing", value: "70% completed", level: "warning" },
            { title: "Backup readiness", value: "Good reserve", level: "active" }
        ],
        readinessTasks: [
            {
                title: "Brace roof edges around panel mounts",
                dueDate: "T-72 hours",
                priority: "high",
                location: "Sloped roof sections",
                description: "Check roof sheets and panel anchor points together so one failure does not pull the other loose."
            },
            {
                title: "Stage a dry repair kit indoors",
                dueDate: "T-48 hours",
                priority: "medium",
                location: "Community hall and homes",
                description: "Store gloves, rope, tape, labels, insulated tools, and photo checklists for volunteers."
            },
            {
                title: "Confirm fallback routes to safe points",
                dueDate: "T-24 hours",
                priority: "medium",
                location: "Neighborhood footpaths",
                description: "Share the nearest shelter and charging points in case roads are blocked after the storm."
            }
        ],
        timeline: [
            { icon: "🏚️", title: "T-72 hours", detail: "Inspect roof sheets and mounting rails before strong rain makes access unsafe." },
            { icon: "🧰", title: "T-48 hours", detail: "Pre-stage volunteer kits and household labels for post-storm inspection routes." },
            { icon: "📍", title: "T-24 hours", detail: "Confirm fallback walking paths to the shelter and the nearest charging point." },
            { icon: "🔦", title: "Landfall", detail: "Run lights and communications only until access routes are confirmed safe." }
        ],
        resources: [
            { icon: "📘", title: "Roof and panel bracing brief", meta: "Simple visual inspection steps" },
            { icon: "🪢", title: "Volunteer safety kit reference", meta: "What to pre-position indoors" },
            { icon: "📍", title: "Offline support route note", meta: "Printed shelter and charging map" }
        ],
        checklist: [
            { icon: "🛖", title: "Inspect roof and solar together", body: "A loose roof sheet can damage the panel mount even if the array itself looks stable." },
            { icon: "📦", title: "Pre-position repair basics", body: "Keep insulated gloves, labels, and dry storage ready for fast assessments later." },
            { icon: "🗺️", title: "Share a paper route map", body: "Do not rely only on phones if signal or battery availability drops." }
        ],
        backupProfile: {
            reserve: "6.2 kWh available",
            solarForecast: "Intermittent recharge possible after midday",
            modeNote: "Hold reserve for lighting, phones, radio, and one communications hotspot if needed.",
            supportLocations: [
                { name: "Mountain School Shelter", type: "Shelter", distance: "0.7 km", note: "Sleeping mats and rain cover" },
                { name: "Community Workshop", type: "Charging point", distance: "1.0 km", note: "Tool bench and solar charging table" },
                { name: "Health Outreach House", type: "Safe point", distance: "1.6 km", note: "Medical staff and radio contact" }
            ],
            backupPlans: [
                { title: "Keep one hotspot window only", tag: "Communications", body: "Use a single scheduled connectivity window to reduce battery drain." },
                { title: "Move evening activities to one lit room", tag: "Lighting", body: "Concentrate lighting in one shared space instead of several separate rooms." },
                { title: "Use the workshop charging table", tag: "Community plan", body: "Route daytime charging to the workshop rather than each home running extra loads." }
            ]
        }
    }
];

const essentialLoads = [
    { name: "LED lights", watts: 18, normalUse: "6 hrs", backupUse: "4 hrs", note: "One shared room only" },
    { name: "Phones", watts: 25, normalUse: "4 charges", backupUse: "2 charges", note: "Emergency contacts first" },
    { name: "Radio", watts: 8, normalUse: "6 hrs", backupUse: "3 scheduled check-ins", note: "Keep off between updates" },
    { name: "Ventilation fan", watts: 35, normalUse: "4 hrs", backupUse: "2 hrs", note: "Only if heat risk is high" }
];

let damageReports = [
    {
        id: 1,
        communityId: "coastal",
        household: "Household A12",
        assetType: "panel",
        severity: "high",
        status: "Awaiting technician",
        issue: "Frame shifted after roof impact",
        vulnerability: "high"
    },
    {
        id: 2,
        communityId: "coastal",
        household: "Household C07",
        assetType: "wiring",
        severity: "medium",
        status: "Volunteer check scheduled",
        issue: "Controller wiring exposed near wall entry",
        vulnerability: "medium"
    },
    {
        id: 3,
        communityId: "delta",
        household: "Household B03",
        assetType: "battery",
        severity: "high",
        status: "Dry relocation in progress",
        issue: "Battery rack reached by floodwater",
        vulnerability: "high"
    },
    {
        id: 4,
        communityId: "highland",
        household: "Household H11",
        assetType: "roof",
        severity: "medium",
        status: "Roof crew review",
        issue: "Roof sheet loosened beside panel mount",
        vulnerability: "medium"
    }
];

let selectedCommunityId = communities[0].id;
let backupModeActive = false;
let damageMixChart;
let repairTrendChart;

function getSelectedCommunity() {
    return communities.find((community) => community.id === selectedCommunityId) || communities[0];
}

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");
    pages.forEach((page) => page.classList.remove("active"));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add("active");
    }

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => link.classList.remove("active"));

    const activeNavLink = document.querySelector(`[href="#${pageId}"]`);
    if (activeNavLink) {
        activeNavLink.classList.add("active");
    }

    const navMenu = document.querySelector(".nav-menu");
    navMenu.classList.remove("active");

    renderSelectedCommunityViews();
}

function scrollToMission() {
    const missionSection = document.getElementById("mission");
    if (missionSection) {
        missionSection.scrollIntoView({ behavior: "smooth" });
    }
}

function populateCommunitySelects() {
    const selects = [
        document.getElementById("communitySelect"),
        document.getElementById("damageCommunitySelect")
    ];

    selects.forEach((select) => {
        if (!select) {
            return;
        }

        select.innerHTML = communities
            .map(
                (community) =>
                    `<option value="${community.id}">${community.name}</option>`
            )
            .join("");

        select.value = selectedCommunityId;
    });
}

function renderSelectedCommunityViews() {
    const community = getSelectedCommunity();
    renderPreparePage(community);
    renderBackupPage(community);
    renderRecoveryPage(community);
}

function renderPreparePage(community) {
    const summary = document.getElementById("communitySummary");
    if (summary) {
        summary.textContent = community.summary;
    }

    const taskContainer = document.getElementById("readinessTasks");
    if (taskContainer) {
        taskContainer.innerHTML = community.readinessTasks
            .map(
                (task) => `
                    <div class="maintenance-task ${task.priority}">
                        <div class="task-header">
                            <div class="task-title">${task.title}</div>
                            <div class="task-priority ${task.priority}">${task.priority}</div>
                        </div>
                        <div class="task-details">
                            <div><strong>⏱️ Due:</strong> ${task.dueDate}</div>
                            <div><strong>📍 Area:</strong> ${task.location}</div>
                            <div><strong>📝 Action:</strong> ${task.description}</div>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const statusContainer = document.getElementById("stormStatus");
    if (statusContainer) {
        statusContainer.innerHTML = community.riskStats
            .map(
                (stat) => `
                    <div class="status-item">
                        <span class="status-indicator ${stat.level}"></span>
                        <div>
                            <div class="status-title">${stat.title}</div>
                            <div class="status-value">${stat.value}</div>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const timelineContainer = document.getElementById("stormTimeline");
    if (timelineContainer) {
        timelineContainer.innerHTML = community.timeline
            .map(
                (item) => `
                    <div class="resource-item">
                        <span class="resource-icon">${item.icon}</span>
                        <div>
                            <div class="resource-title">${item.title}</div>
                            <div class="resource-duration">${item.detail}</div>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const resourcesContainer = document.getElementById("safetyResources");
    if (resourcesContainer) {
        resourcesContainer.innerHTML = community.resources
            .map(
                (resource) => `
                    <div class="resource-item">
                        <span class="resource-icon">${resource.icon}</span>
                        <div>
                            <div class="resource-title">${resource.title}</div>
                            <div class="resource-duration">${resource.meta}</div>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const checklistContainer = document.getElementById("preparednessChecklist");
    if (checklistContainer) {
        checklistContainer.innerHTML = community.checklist
            .map(
                (item) => `
                    <div class="recommendation-item">
                        <div class="recommendation-header">
                            <span class="recommendation-icon">${item.icon}</span>
                            <strong>${item.title}</strong>
                        </div>
                        <p>${item.body}</p>
                    </div>
                `
            )
            .join("");
    }
}

function renderBackupPage(community) {
    const modeButton = document.getElementById("toggleBackupMode");
    if (modeButton) {
        modeButton.textContent = backupModeActive ? "Disable Backup Mode" : "Activate Backup Mode";
    }

    const summaryContainer = document.getElementById("backupModeSummary");
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <div class="mode-banner ${backupModeActive ? "active" : "standby"}">
                <div>
                    <div class="mode-label">Mode status</div>
                    <div class="mode-title">${backupModeActive ? "Battery-Backup Mode Active" : "Standby Mode"}</div>
                </div>
                <div class="mode-pill">${community.name}</div>
            </div>
            <div class="status-grid compact">
                <div class="status-item">
                    <span class="status-indicator active"></span>
                    <div>
                        <div class="status-title">Battery reserve</div>
                        <div class="status-value">${community.backupProfile.reserve}</div>
                    </div>
                </div>
                <div class="status-item">
                    <span class="status-indicator ${backupModeActive ? "warning" : "active"}"></span>
                    <div>
                        <div class="status-title">Solar recharge outlook</div>
                        <div class="status-value">${community.backupProfile.solarForecast}</div>
                    </div>
                </div>
            </div>
            <p class="mode-description">${backupModeActive ? community.backupProfile.modeNote : "Activate conservation mode when outage risk is rising or safe shutdown has already been completed."}</p>
        `;
    }

    const loadContainer = document.getElementById("essentialLoads");
    if (loadContainer) {
        loadContainer.innerHTML = essentialLoads
            .map(
                (load) => `
                    <div class="funding-item">
                        <div class="funding-header">
                            <div>
                                <div class="funding-title">${load.name}</div>
                                <div class="funding-amount">${load.watts}W draw</div>
                            </div>
                            <div class="deadline-tag">${backupModeActive ? load.backupUse : load.normalUse}</div>
                        </div>
                        <div class="funding-details">
                            <p><strong>Recommended use:</strong> ${backupModeActive ? load.backupUse : load.normalUse}</p>
                            <p><strong>Guidance:</strong> ${load.note}</p>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const supportContainer = document.getElementById("supportLocations");
    if (supportContainer) {
        supportContainer.innerHTML = community.backupProfile.supportLocations
            .map(
                (location) => `
                    <div class="startup-item">
                        <div class="startup-header">
                            <div>
                                <div class="startup-name">${location.name}</div>
                                <div class="founder-info">📍 ${location.distance} • ${location.type}</div>
                            </div>
                            <div class="funding-amount">${backupModeActive ? "Open" : "Standby"}</div>
                        </div>
                        <div class="startup-details">
                            <p>${location.note}</p>
                        </div>
                    </div>
                `
            )
            .join("");
    }

    const plansContainer = document.getElementById("backupPlans");
    if (plansContainer) {
        plansContainer.innerHTML = community.backupProfile.backupPlans
            .map(
                (plan) => `
                    <div class="story-item">
                        <div class="story-header">
                            <h4>${plan.title}</h4>
                            <span class="funding-amount">${plan.tag}</span>
                        </div>
                        <p>${plan.body}</p>
                    </div>
                `
            )
            .join("");
    }
}

function getReportsForSelectedCommunity() {
    return damageReports.filter((report) => report.communityId === selectedCommunityId);
}

function renderRecoveryPage(community) {
    renderRecoveryStats(community);
    renderDamageAssessment();
    renderRepairMap(community);
    renderRecoveryRecommendations(community);
    renderDamageMixChart();
    renderRepairTrendChart();
}

function renderRecoveryStats() {
    const reports = getReportsForSelectedCommunity();
    const highPriorityCount = reports.filter((report) => report.severity === "high").length;
    const vulnerableCount = reports.filter((report) => report.vulnerability === "high").length;
    const triageCompletion = reports.length === 0 ? 0 : Math.min(92, 45 + reports.length * 9);

    const statsContainer = document.getElementById("recoveryStats");
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="profile-stat">
                <span class="stat-label">Open reports</span>
                <span class="stat-value">${reports.length}</span>
            </div>
            <div class="profile-stat">
                <span class="stat-label">High priority</span>
                <span class="stat-value">${highPriorityCount}</span>
            </div>
            <div class="profile-stat">
                <span class="stat-label">Youth teams ready</span>
                <span class="stat-value">${Math.max(2, reports.length)}</span>
            </div>
            <div class="profile-stat">
                <span class="stat-label">Vulnerable homes</span>
                <span class="stat-value">${vulnerableCount}</span>
            </div>
        `;
    }

    const triageLabel = document.getElementById("triageCompletionLabel");
    const triageBar = document.getElementById("triageCompletionBar");
    if (triageLabel) {
        triageLabel.textContent = `Triage completion: ${triageCompletion}%`;
    }
    if (triageBar) {
        triageBar.style.width = `${triageCompletion}%`;
    }
}

function getAssessmentAction(report) {
    if (report.action) {
        return report.action;
    }

    if (report.severity === "high") {
        return "Keep the system isolated and prioritize technician review before any household restart.";
    }

    if (report.severity === "medium") {
        return "Schedule a guided volunteer inspection and capture more evidence before reconnecting equipment.";
    }

    return "Record the issue and include it in the next standard repair route.";
}

function renderDamageAssessment() {
    const container = document.getElementById("damageAssessment");
    if (!container) {
        return;
    }

    const latestReport = getReportsForSelectedCommunity()[0];
    if (latestReport) {
        container.innerHTML = `
            <div class="recommendation-item">
                <div class="recommendation-header">
                    <span class="recommendation-icon">📌</span>
                    <strong>${latestReport.household} classified as ${latestReport.severity.toUpperCase()} priority</strong>
                </div>
                <p><strong>Asset:</strong> ${formatAssetType(latestReport.assetType)}</p>
                <p><strong>Suggested action:</strong> ${getAssessmentAction(latestReport)}</p>
                <p><strong>Dispatch status:</strong> ${latestReport.status}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="recommendation-item">
            <div class="recommendation-header">
                <span class="recommendation-icon">🧠</span>
                <strong>Awaiting new upload</strong>
            </div>
            <p>Submit a field photo and short note to simulate AI classification, safety advice, and dispatch priority.</p>
        </div>
    `;
}

function renderRepairMap() {
    const container = document.getElementById("repairMap");
    if (!container) {
        return;
    }

    const reports = getReportsForSelectedCommunity().sort((a, b) => {
        const severityOrder = { high: 0, medium: 1, low: 2 };
        return severityOrder[a.severity] - severityOrder[b.severity];
    });

    if (reports.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                No damage reports yet for this community. Upload the first assessment to build the repair queue.
            </div>
        `;
        return;
    }

    container.innerHTML = reports
        .map(
            (report) => `
                <div class="map-item ${report.severity}">
                    <div class="story-header">
                        <h4>${report.household}</h4>
                        <span class="map-badge">${report.severity}</span>
                    </div>
                    <p><strong>Asset:</strong> ${formatAssetType(report.assetType)}</p>
                    <p><strong>Issue:</strong> ${report.issue}</p>
                    <p><strong>Status:</strong> ${report.status}</p>
                </div>
            `
        )
        .join("");
}

function renderRecoveryRecommendations(community) {
    const reports = getReportsForSelectedCommunity();
    const highPriorityCount = reports.filter((report) => report.severity === "high").length;
    const batteryIssues = reports.filter((report) => report.assetType === "battery").length;
    const wiringIssues = reports.filter((report) => report.assetType === "wiring").length;

    const items = [
        {
            icon: "🎯",
            title: "Priority action",
            body:
                highPriorityCount > 0
                    ? `Dispatch technical support first to ${highPriorityCount} high-priority households in ${community.name}, especially where safety isolation is needed before repairs.`
                    : `Keep triage teams moving through ${community.name} while the queue is still manageable and conditions remain safe.`
        },
        {
            icon: "🔋",
            title: "Equipment focus",
            body:
                batteryIssues > 0
                    ? `Battery-related damage is present in ${batteryIssues} report(s). Keep dry relocation kits and insulated handling procedures ready.`
                    : `No battery-critical cases currently dominate the queue, so volunteers can start with visual panel and roof inspections.`
        },
        {
            icon: "🤝",
            title: "Volunteer coordination",
            body:
                wiringIssues > 0
                    ? `Route wiring and controller cases to trained youth volunteers with technician oversight before households attempt reconnection.`
                    : `Use youth volunteers for photo verification, household check-ins, and repair route updates while technician slots remain limited.`
        }
    ];

    const container = document.getElementById("recoveryRecommendations");
    if (container) {
        container.innerHTML = items
            .map(
                (item) => `
                    <div class="recommendation-item">
                        <div class="recommendation-header">
                            <span class="recommendation-icon">${item.icon}</span>
                            <strong>${item.title}</strong>
                        </div>
                        <p>${item.body}</p>
                    </div>
                `
            )
            .join("");
    }
}

function renderDamageMixChart() {
    const canvas = document.getElementById("damageMixChart");
    if (!canvas) {
        return;
    }

    const reports = getReportsForSelectedCommunity();
    const counts = {
        high: reports.filter((report) => report.severity === "high").length,
        medium: reports.filter((report) => report.severity === "medium").length,
        low: reports.filter((report) => report.severity === "low").length
    };

    if (damageMixChart) {
        damageMixChart.destroy();
    }

    damageMixChart = new Chart(canvas.getContext("2d"), {
        type: "doughnut",
        data: {
            labels: ["High", "Medium", "Low"],
            datasets: [
                {
                    data: [counts.high, counts.medium, counts.low],
                    backgroundColor: ["#dc2626", "#f59e0b", "#22c55e"],
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        padding: 15,
                        usePointStyle: true
                    }
                }
            },
            cutout: "62%"
        }
    });
}

function renderRepairTrendChart() {
    const canvas = document.getElementById("repairTrendChart");
    if (!canvas) {
        return;
    }

    const reports = getReportsForSelectedCommunity();
    const highCount = reports.filter((report) => report.severity === "high").length;
    const mediumCount = reports.filter((report) => report.severity === "medium").length;
    const lowCount = reports.filter((report) => report.severity === "low").length;

    if (repairTrendChart) {
        repairTrendChart.destroy();
    }

    repairTrendChart = new Chart(canvas.getContext("2d"), {
        type: "line",
        data: {
            labels: ["Incoming", "Triaged", "Assigned", "Cleared"],
            datasets: [
                {
                    label: "Critical route",
                    data: [highCount, Math.max(highCount - 1, 0), Math.max(highCount - 1, 0), Math.max(highCount - 2, 0)],
                    borderColor: "#dc2626",
                    backgroundColor: "rgba(220, 38, 38, 0.12)",
                    tension: 0.35,
                    fill: true
                },
                {
                    label: "Standard route",
                    data: [mediumCount + lowCount, mediumCount + lowCount, Math.max(mediumCount + lowCount - 1, 0), Math.max(lowCount, 0)],
                    borderColor: "#0f766e",
                    backgroundColor: "rgba(15, 118, 110, 0.12)",
                    tension: 0.35,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            interaction: {
                intersect: false,
                mode: "index"
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    },
                    grid: {
                        color: "rgba(0, 0, 0, 0.1)"
                    }
                },
                x: {
                    grid: {
                        color: "rgba(0, 0, 0, 0.08)"
                    }
                }
            },
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        padding: 15,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

function formatAssetType(assetType) {
    const labels = {
        panel: "Solar panel",
        battery: "Battery storage",
        wiring: "Wiring / controller",
        roof: "Roof structure"
    };
    return labels[assetType] || assetType;
}

function classifyDamage(assetType, vulnerability, note, fileName) {
    const text = `${note} ${fileName}`.toLowerCase();

    let score = 1;
    if (assetType === "battery" || assetType === "wiring") {
        score += 1;
    }
    if (vulnerability === "high") {
        score += 1;
    }
    if (text.includes("smoke") || text.includes("spark") || text.includes("burn") || text.includes("flood")) {
        score += 2;
    }
    if (text.includes("loose") || text.includes("crack") || text.includes("water") || text.includes("exposed")) {
        score += 1;
    }

    if (score >= 4) {
        return {
            severity: "high",
            status: "Dispatch same-day technician",
            action: "Isolate the system, keep people away from damaged components, and prioritize technician review before any restart."
        };
    }

    if (score >= 3) {
        return {
            severity: "medium",
            status: "Volunteer assessment first",
            action: "Capture more photos, check surrounding roof or wiring conditions, and schedule a guided inspection."
        };
    }

    return {
        severity: "low",
        status: "Monitor and bundle for next route",
        action: "Record the issue, avoid unnecessary handling, and include it in the next scheduled repair round."
    };
}

function handleDamageAnalysis() {
    const communitySelect = document.getElementById("damageCommunitySelect");
    const assetTypeSelect = document.getElementById("assetTypeSelect");
    const vulnerabilitySelect = document.getElementById("vulnerabilitySelect");
    const photoInput = document.getElementById("damagePhoto");
    const notesInput = document.getElementById("damageNotes");

    if (!communitySelect || !assetTypeSelect || !vulnerabilitySelect || !photoInput || !notesInput) {
        return;
    }

    selectedCommunityId = communitySelect.value;
    syncCommunitySelects();

    const assetType = assetTypeSelect.value;
    const vulnerability = vulnerabilitySelect.value;
    const note = notesInput.value.trim();
    const fileName = photoInput.files[0] ? photoInput.files[0].name : "field-upload.jpg";
    const result = classifyDamage(assetType, vulnerability, note, fileName);

    const householdCode = `${selectedCommunityId.slice(0, 1).toUpperCase()}${String(damageReports.length + 11).padStart(2, "0")}`;
    const report = {
        id: Date.now(),
        communityId: selectedCommunityId,
        household: `Household ${householdCode}`,
        assetType,
        severity: result.severity,
        status: result.status,
        action: result.action,
        issue: note || `New ${formatAssetType(assetType).toLowerCase()} report uploaded for AI triage.`,
        vulnerability
    };

    damageReports = [report, ...damageReports];

    renderSelectedCommunityViews();
}

function syncCommunitySelects() {
    const communitySelect = document.getElementById("communitySelect");
    const damageCommunitySelect = document.getElementById("damageCommunitySelect");

    if (communitySelect) {
        communitySelect.value = selectedCommunityId;
    }
    if (damageCommunitySelect) {
        damageCommunitySelect.value = selectedCommunityId;
    }
}

function initMobileNavigation() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
}

function animateNumber(element, start, end, suffix, duration) {
    const startTimestamp = performance.now();

    function step(timestamp) {
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = `${current}${suffix}`;

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const element = entry.target;
            const originalText = element.dataset.original || element.textContent.trim();
            element.dataset.original = originalText;

            const numericValue = parseInt(originalText.replace(/[^\d]/g, ""), 10);
            if (!Number.isNaN(numericValue) && numericValue > 0) {
                const suffix = originalText.replace(String(numericValue), "");
                animateNumber(element, 0, numericValue, suffix, 1400);
            }

            observer.unobserve(element);
        });
    });

    document.querySelectorAll(".stat-number").forEach((stat) => observer.observe(stat));
}

document.addEventListener("DOMContentLoaded", () => {
    initMobileNavigation();
    populateCommunitySelects();
    syncCommunitySelects();
    renderSelectedCommunityViews();
    observeElements();

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            showPage(link.getAttribute("href").substring(1));
        });
    });

    const communitySelect = document.getElementById("communitySelect");
    if (communitySelect) {
        communitySelect.addEventListener("change", (event) => {
            selectedCommunityId = event.target.value;
            syncCommunitySelects();
            renderSelectedCommunityViews();
        });
    }

    const damageCommunitySelect = document.getElementById("damageCommunitySelect");
    if (damageCommunitySelect) {
        damageCommunitySelect.addEventListener("change", (event) => {
            selectedCommunityId = event.target.value;
            syncCommunitySelects();
            renderSelectedCommunityViews();
        });
    }

    const backupModeButton = document.getElementById("toggleBackupMode");
    if (backupModeButton) {
        backupModeButton.addEventListener("click", () => {
            backupModeActive = !backupModeActive;
            renderBackupPage(getSelectedCommunity());
        });
    }

    const analyzeDamageBtn = document.getElementById("analyzeDamageBtn");
    if (analyzeDamageBtn) {
        analyzeDamageBtn.addEventListener("click", handleDamageAnalysis);
    }

});
