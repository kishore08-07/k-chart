import { GraphQLClient, gql } from 'graphql-request';
import dotenv from 'dotenv';

dotenv.config();

const endpoint = 'https://api.github.com/graphql';

export async function fetchStats(username) {
    const token = process.env.GH_TOKEN;
    if (!token) {
        throw new Error('GH_TOKEN is missing');
    }

    const client = new GraphQLClient(endpoint, {
        headers: {
            authorization: `Bearer ${token}`,
        },
    });

    // 1. Fetch Basic Info and CreatedAt
    const basicQuery = gql`
      query userInfo($login: String!) {
        user(login: $login) {
          name
          login
          createdAt
          pullRequests(first: 1) {
            totalCount
          }
          mergedPullRequests: pullRequests(first: 1, states: [MERGED]) {
            totalCount
          }
          issues(first: 1) {
            totalCount
          }
          repositories(first: 100, ownerAffiliations: [OWNER], orderBy: {field: UPDATED_AT, direction: DESC}) {
            nodes {
              name
              languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
                edges {
                  size
                  node {
                    color
                    name
                  }
                }
              }
            }
          }
        }
      }
    `;

    const basicData = await client.request(basicQuery, { login: username });
    const user = basicData.user;

    // 2. Fetch Contributions Year by Year
    const createdYear = new Date(user.createdAt).getFullYear();
    const currentYear = new Date().getFullYear();

    const yearsToFetch = [];
    for (let y = createdYear; y <= currentYear; y++) {
        yearsToFetch.push(y);
    }

    // Build dynamic query for all years
    // We need totalCommitContributions and contributionCalendar for each year
    const yearQueries = yearsToFetch.map(year => {
        return `
          year${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${year}-12-31T23:59:59Z") {
            totalCommitContributions
            restrictedContributionsCount
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        `;
    }).join('\n');

    const historyQuery = gql`
      query history($login: String!) {
        user(login: $login) {
          ${yearQueries}
        }
      }
    `;

    const historyData = await client.request(historyQuery, { login: username });

    return processData(user, historyData.user, currentYear);
}

function processData(user, historyUser, currentYear) {
    let totalContributionsAllTime = 0;
    let totalCommitsThisYear = 0;
    let totalContributionsThisYear = 0;
    let allWeeks = []; // For streak calculation

    // Iterate over the years in historyUser (year2020, year2021...)
    // Keys might not be in order, so we should sort or just iterate values if keys are distinctive
    // Actually streaks depend on order.

    const years = Object.keys(historyUser).sort(); // year2020, year2021...

    years.forEach(yearKey => {
        const data = historyUser[yearKey];
        const yearInt = parseInt(yearKey.replace('year', ''));

        // Sum All Time
        totalContributionsAllTime += data.contributionCalendar.totalContributions;

        // Check "This Year"
        if (yearInt === currentYear) {
            totalCommitsThisYear = data.totalCommitContributions;
            totalContributionsThisYear = data.contributionCalendar.totalContributions;
        }

        // Collect weeks for streaks
        // Note: weeks might overlap at year boundaries? 
        // GitHub API usually handles this by respecting the 'from/to'.
        // We push them in chronological order.
        allWeeks.push(...data.contributionCalendar.weeks);
    });

    // 2. Total PRs
    const totalPRs = user.pullRequests.totalCount;
    const mergedPRs = user.mergedPullRequests.totalCount;

    // 3. Issues
    const totalIssues = user.issues.totalCount;

    // 4. Top Languages
    const langMap = {};
    let totalSize = 0;

    user.repositories.nodes.forEach(repo => {
        repo.languages.edges.forEach(edge => {
            const { name, color } = edge.node;
            const size = edge.size;

            if (!langMap[name]) {
                langMap[name] = { size: 0, color, name };
            }
            langMap[name].size += size;
            totalSize += size;
        });
    });

    const languages = Object.values(langMap)
        .sort((a, b) => b.size - a.size)
        .slice(0, 5)
        .map(lang => ({
            ...lang,
            percentage: ((lang.size / totalSize) * 100).toFixed(1)
        }));

    // 5. Streaks
    // Flatten days
    const days = allWeeks.flatMap(w => w.contributionDays);

    // Sort days chronologically to be safe
    days.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Remove duplicates? Boundaries might duplicate days 'Jan 1'?
    // Set to ensure uniqueness based on date string
    const uniqueDaysMap = new Map();
    days.forEach(d => uniqueDaysMap.set(d.date, d));
    const uniqueDays = Array.from(uniqueDaysMap.values()).sort((a, b) => new Date(a.date) - new Date(b.date));

    // Calculate current streak
    const today = new Date().toISOString().split('T')[0];
    const pastDays = uniqueDays.filter(day => day.date <= today);

    let currentStreak = 0;
    const reversedDays = [...pastDays].reverse();

    for (const day of reversedDays) {
        if (day.contributionCount > 0) {
            currentStreak++;
        } else {
            if (currentStreak === 0 && day.date === today) {
                continue;
            }
            break;
        }
    }

    let longestStreak = 0;
    let tempStreak = 0;
    for (const day of uniqueDays) {
        if (day.contributionCount > 0) {
            tempStreak++;
            if (tempStreak > longestStreak) {
                longestStreak = tempStreak;
            }
        } else {
            tempStreak = 0;
        }
    }

    return {
        name: user.name || user.login,
        totalCommitsThisYear,
        totalContributionsThisYear,
        totalContributionsAllTime,
        totalPRs,
        mergedPRs,
        totalIssues,
        languages,
        currentStreak,
        longestStreak,
        currentYear
    };
}
