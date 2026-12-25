const HACKDEX_DOWNLOAD_BASELINE = 5300;

function getHackDexDownloads(row) {
    return Math.max(Number(row.hackdex_downloads) || 0, HACKDEX_DOWNLOAD_BASELINE);
}

function respond(data, status = 200) {
    return Response.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store"
        }
    });
}

export async function onRequestGet({ env }) {
    const row = await env.DB.prepare(`
        SELECT hackdex_downloads, site_downloads
        FROM download_counter
        WHERE id = 1
    `).first();

    if (!row) {
        return respond({ error: "Counter not initialized" }, 503);
    }

    const hackdex = getHackDexDownloads(row);
    return respond({
        hackdex,
        site: row.site_downloads,
        total: hackdex + row.site_downloads
    });
}

export async function onRequestPost({ env, request }) {
    if (request.headers.get("Origin") !== new URL(request.url).origin) {
        return respond({ error: "Forbidden" }, 403);
    }

    const row = await env.DB.prepare(`
        UPDATE download_counter
        SET site_downloads = site_downloads + 1
        WHERE id = 1
        RETURNING hackdex_downloads, site_downloads
    `).first();

    if (!row) {
        return respond({ error: "Counter not initialized" }, 503);
    }

    const hackdex = getHackDexDownloads(row);
    return respond({
        hackdex,
        site: row.site_downloads,
        total: hackdex + row.site_downloads
    });
}
