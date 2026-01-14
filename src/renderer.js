import { icons, themes } from './icons.js';

export function renderSVG(stats, options = {}) {
   const {
      name,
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
   } = stats;

   const themeName = options.theme || 'light';
   const theme = themes[themeName] || themes.light;

   const cardWidth = 580;
   const cardHeight = 285; // Increased height for stacked streaks

   const styles = `
    .header { font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.title}; }
    .stat { font: 600 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.text}; }
    .stat-bold { font: 700 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.text}; }
    .label { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.secondary}; }
    .lang-name { font: 400 11px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.text}; }
    .icon { color: ${theme.icon}; }
    .icon-purple { color: #8250df; }
    .icon-green { color: #2da44e; }
    .icon-orange { color: #e36209; }
  `;

   // Language bars helper
   const langBars = languages.map((lang, index) => {
      return `
        <g transform="translate(0, ${index * 20})">
           <text x="360" y="10" class="lang-name">${lang.name} (${lang.percentage}%)</text>
           <rect x="460" y="2" width="${lang.percentage}" height="8" rx="2" fill="${lang.color || '#ccc'}" />
        </g>
     `;
   }).join('');

   return `
    <svg width="${cardWidth}" height="${cardHeight}" viewBox="0 0 ${cardWidth} ${cardHeight}" xmlns="http://www.w3.org/2000/svg">
      <style>
        ${styles}
      </style>
      <rect x="0.5" y="0.5" rx="4.5" height="${cardHeight - 1}" stroke="${theme.border}" width="${cardWidth - 1}" fill="${theme.bg}" stroke-opacity="1"/>
      
      <g transform="translate(25, 35)">
        <text x="0" y="0" class="header">${name}'s GitHub Stats</text>
      </g>

      <g transform="translate(25, 65)">
        
        <!-- Contributions -->
        <g transform="translate(0, 0)">
           <g class="icon icon-green" transform="scale(0.8)">${icons.flame}</g>
           <text x="25" y="10" class="stat">Total Contributions:</text>
           <text x="200" y="10" class="stat-bold">${totalContributionsAllTime}</text>
        </g>

        <!-- Current Year -->
        <g transform="translate(0, 25)">
           <g class="icon" transform="scale(0.8)">${icons.calendar}</g>
           <text x="25" y="10" class="stat">Contributions in ${currentYear}:</text>
           <text x="200" y="10" class="stat-bold">${totalContributionsThisYear}</text>
        </g>

        <!-- Commits -->
        <g transform="translate(0, 50)">
           <g class="icon icon-green" transform="scale(0.8)">${icons.commit}</g>
           <text x="25" y="10" class="stat">Commits in ${currentYear}:</text>
           <text x="200" y="10" class="stat-bold">${totalCommitsThisYear}</text>
        </g>

        <!-- PRs -->
        <g transform="translate(0, 75)">
           <g class="icon icon-green" transform="scale(0.8)">${icons.pr}</g>
           <text x="25" y="10" class="stat">Total PRs:</text>
           <text x="200" y="10" class="stat-bold">${totalPRs}</text>
        </g>

        <!-- Merged PRs -->
        <g transform="translate(0, 100)">
           <g class="icon icon-purple" transform="scale(0.8)">${icons.merge}</g>
           <text x="25" y="10" class="stat">Merged PRs:</text>
           <text x="200" y="10" class="stat-bold">${mergedPRs}</text>
        </g>

        <!-- Issues -->
        <g transform="translate(0, 125)">
           <g class="icon icon-green" transform="scale(0.8)">${icons.issue}</g>
           <text x="25" y="10" class="stat">Total Issues:</text>
           <text x="200" y="10" class="stat-bold">${totalIssues}</text>
        </g>

        <!-- Streak -->
        <g transform="translate(0, 150)">
            <g class="icon icon-orange" transform="scale(0.8)">${icons.flameFilled}</g> 
            <text x="25" y="10" class="stat">Current Streak:</text>
            <text x="200" y="10" class="stat-bold">${currentStreak}</text>
        </g>
        <g transform="translate(0, 175)">
            <g class="icon icon-orange" transform="scale(0.8)">${icons.flame}</g> 
            <text x="25" y="10" class="stat">Longest Streak:</text>
            <text x="200" y="10" class="stat-bold">${longestStreak}</text>
        </g>
      </g>

      <!-- Languages -->
      <g transform="translate(0, 35)">
         <text x="360" y="0" class="header">Most Used Languages</text>
         <g transform="translate(0, 25)">
             ${langBars}
         </g>
      </g>

    </svg>
  `;
}
