# AGENTS.md

This file provides guidelines for agentic coding agents operating in this Pelican-based blog repository.

## Build/Lint/Test Commands

- Build site: `make html`
- Build and serve: `make devserver`
- Clean output: `make clean`
- Publish: `make publish`
- Run development server with live reload: `make devserver`
- Serve site locally: `make serve`
- Run with debug mode: `make DEBUG=1 html`

## Code Style Guidelines

- Python code follows PEP 8 style guide
- Templates use Jinja2 syntax
- Content is written in Markdown
- All Python files are formatted with Black
- Variable naming follows Python conventions
- Comments are in English and explain complex logic
- Imports are organized in standard order (stdlib, third-party, local)
- Template inheritance follows Pelican conventions
- Theme files follow Jinja2 best practices
- Content files use proper Markdown formatting with headers, lists, and code blocks
- Use consistent indentation (4 spaces for Python, 2 spaces for HTML/CSS)

## Error Handling

- All Python code should include appropriate try/except blocks for file operations
- Template errors should be handled gracefully with proper fallbacks
- Use Pelican's built-in error handling mechanisms where available

## Special Rules

- No external dependencies beyond Pelican and standard Python libraries
- All content in `content/` directory
- Themes in `themes/` directory
- Configuration in `pelicanconf.py` and `publishconf.py`
- All Python code should be compatible with Python 3.6+
- Template files should be compatible with Jinja2 syntax
- Content files should use proper Markdown syntax with appropriate front-matter

## Testing Guidelines

- No explicit tests currently exist in this repository
- Test by building the site and checking for errors
- Validate HTML output with `make html` and inspect generated files
- Ensure all links and assets resolve correctly
- Check that themes render correctly with different content types

## Code Organization

- Python configuration files (pelicanconf.py, publishconf.py) should be kept minimal
- Content files in `content/` should use consistent front-matter structure
- Theme files should follow the standard Pelican theme structure
- CSS and JavaScript should be organized in `themes/evtheme/static/` directory
- All theme templates should extend base.html properly
