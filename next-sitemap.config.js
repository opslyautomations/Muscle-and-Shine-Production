/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.muscleandshine.com",
  generateRobotsTxt: false,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ["/api/*"],
  additionalPaths: async (config) => {
    return [
      { loc: "/", changefreq: "weekly", priority: 1.0 },
      { loc: "/about", changefreq: "monthly", priority: 0.8 },
      { loc: "/reviews", changefreq: "weekly", priority: 0.8 },
      { loc: "/gallery", changefreq: "weekly", priority: 0.7 },
      { loc: "/contact", changefreq: "monthly", priority: 0.9 },
      { loc: "/specials", changefreq: "weekly", priority: 0.7 },
      { loc: "/blog", changefreq: "weekly", priority: 0.8 },
    ];
  },
};
