const GITHUB_USERNAME = 'trung2605';
const API_BASE = 'https://api.github.com';
const CACHE_KEY = 'github_stats_cache_v5_5flagships';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// Strictly curated 5 BA Flagship public repositories across Lê Trí Trung's GitHub organizations.
const CURATED_FLAGSHIP_REPOS = [
    {
        fullName: 'BienSoDep/biensovip-web',
        fallback: {
            name: 'BienSoDep/biensovip-web',
            description: '61 Atomic FRs, 57 UCs, 86 VP UML/ERD, 61 bảng PostgreSQL (<8ms GIN), VietQR <0.5s & 2.980 Test Cases (100% Pass)',
            htmlUrl: 'https://github.com/BienSoDep/biensovip-web',
            language: 'TypeScript',
            stars: 1,
        },
    },
    {
        fullName: 'BrandHubOrganization/brandhub-infrastructure',
        fallback: {
            name: 'BrandHubOrganization/brandhub-infrastructure',
            description: '141 Atomic FRs, BPMN 2.0, 150+ VP UML, 97 PG + 52 Mongo entities, 79 Mobile screens & 2.512 TCs (100% R3 Pass)',
            htmlUrl: 'https://github.com/BrandHubOrganization/brandhub-infrastructure',
            language: 'TypeScript',
            stars: 1,
        },
    },
    {
        fullName: 'The-MC-Hub/MC_Voice_Training_Backend',
        fallback: {
            name: 'The-MC-Hub/MC_Voice_Training_Backend',
            description: '116 Atomic FRs, 143 VP UML 2.5, 51 Mongo collections, 87 MCs & 2.400+ sessions, 5 PayOS tiers & 2.088 TCs (100% Pass)',
            htmlUrl: 'https://github.com/The-MC-Hub/MC_Voice_Training_Backend',
            language: 'Java',
            stars: 1,
        },
    },
    {
        fullName: 'SWPGr/be-jobfinder',
        fallback: {
            name: 'SWPGr/be-jobfinder',
            description: '56 Atomic FRs, 81 VP UML, 42 PG 16 tables, AI CV-JD Matching (P@5=89.6%) & 6-Way 1-to-1 RTM over 1.292 TCs',
            htmlUrl: 'https://github.com/SWPGr/be-jobfinder',
            language: 'Java',
            stars: 1,
        },
    },
    {
        fullName: 'ThreadLearn/ThreadLearn_AI_Trainning',
        fallback: {
            name: 'ThreadLearn/ThreadLearn_AI_Trainning',
            description: 'ICTA 2026 Co-Author: 2.050-doc BM25 + AST RAG corpus & 300-case benchmark achieving 73.3% accuracy (vs GPT-3.5 65.0%)',
            htmlUrl: 'https://github.com/ThreadLearn/ThreadLearn_AI_Trainning',
            language: 'Python',
            stars: 1,
        },
    },
];

function readCache() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function writeCache(data) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, fetchedAt: Date.now() }));
    } catch {
        // Ignore storage quota / private browsing errors
    }
}

async function fetchLive() {
    const profileRes = await fetch(`${API_BASE}/users/${GITHUB_USERNAME}`);
    if (!profileRes.ok) throw new Error(`GitHub profile fetch failed: ${profileRes.status}`);
    const profileData = await profileRes.json();

    const repoResults = await Promise.allSettled(
        CURATED_FLAGSHIP_REPOS.map(async (entry) => {
            const res = await fetch(`${API_BASE}/repos/${entry.fullName}`);
            if (!res.ok) return entry.fallback;
            const repo = await res.json();
            return {
                name: entry.fallback.name || repo.full_name || repo.name,
                description: repo.description || entry.fallback.description,
                htmlUrl: repo.html_url || entry.fallback.htmlUrl,
                language: repo.language || entry.fallback.language,
                updatedAt: repo.pushed_at || repo.updated_at,
                stars: repo.stargazers_count || 0,
            };
        })
    );

    const curatedRepos = repoResults.map((r, idx) =>
        r.status === 'fulfilled' ? r.value : CURATED_FLAGSHIP_REPOS[idx].fallback
    );

    const sortedByRecent = [...curatedRepos].sort((a, b) => {
        if (!a.updatedAt || !b.updatedAt) return 0;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

    return {
        profile: {
            publicRepos: '14 Orgs · 30+',
            followers: profileData.followers,
            avatarUrl: profileData.avatar_url,
            htmlUrl: profileData.html_url,
        },
        recentRepo: sortedByRecent[0] || curatedRepos[0],
        topRepos: curatedRepos.slice(0, 5),
    };
}

export async function fetchGitHubStats() {
    const cached = readCache();
    const isFresh = cached && (Date.now() - cached.fetchedAt < CACHE_TTL_MS);
    if (isFresh) return cached.data;

    try {
        const data = await fetchLive();
        writeCache(data);
        return data;
    } catch (err) {
        if (cached) return cached.data;
        return {
            profile: {
                publicRepos: '5 BA Orgs · 15+',
                followers: 12,
                avatarUrl: '',
                htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
            },
            recentRepo: CURATED_FLAGSHIP_REPOS[0].fallback,
            topRepos: CURATED_FLAGSHIP_REPOS.map((e) => e.fallback),
        };
    }
}
