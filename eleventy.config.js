module.exports = function(eleventyConfig) {
  // Set Liquid as the default engine
  eleventyConfig.setTemplateFormats(["md", "html", "liquid"]);
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    },
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid"
  };
};
