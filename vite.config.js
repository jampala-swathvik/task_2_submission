import path from "node:path";
import { defineConfig } from "vite";
import nunjucks from "nunjucks";

const projectRoot = path.resolve();
const templatesDir = path.resolve(projectRoot, "templates");

const env = nunjucks.configure(templatesDir, {
    autoescape: true,
    noCache: true
});

const pageMap = {
    "index.html": {
        template: "pages/index.njk",
        pageTitle: "Northstar Studio | Thoughtful Digital Design",
        metaDescription: "Northstar Studio is a polished multi-page studio website built with Nunjucks, Vite, and Bootstrap."
    },
    "about.html": {
        template: "pages/about.njk",
        pageTitle: "Northstar Studio | About & Services",
        metaDescription: "Learn about Northstar Studio, its services, and the design process behind the project."
    },
    "contact.html": {
        template: "pages/contact.njk",
        pageTitle: "Northstar Studio | Contact",
        metaDescription: "Contact Northstar Studio about website design, content direction, and design system work."
    }
};

function renderPage(filename) {
    const page = pageMap[filename];

    if (!page) {
        return null;
    }

    return env.render(page.template, {
        currentPage: filename.replace(".html", ""),
        pageTitle: page.pageTitle,
        metaDescription: page.metaDescription
    });
}

function nunjucksPagesPlugin() {
    return {
        name: "nunjucks-pages-plugin",
        transformIndexHtml: {
            order: "pre",
            handler(_, ctx) {
                const currentFile = ctx?.filename ? path.basename(ctx.filename) : "index.html";
                return renderPage(currentFile);
            }
        },
        handleHotUpdate(ctx) {
            if (ctx.file.startsWith(templatesDir)) {
                ctx.server.ws.send({ type: "full-reload" });
            }
        }
    };
}

export default defineConfig({
    plugins: [nunjucksPagesPlugin()],
    build: {
        rollupOptions: {
            input: {
                index: path.resolve(projectRoot, "index.html"),
                about: path.resolve(projectRoot, "about.html"),
                contact: path.resolve(projectRoot, "contact.html")
            }
        }
    }
});
