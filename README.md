# Kristina M. Noriega | Psychology Teaching Portfolio

A static portfolio covering applied psychology teaching, doctoral research instruction, and curriculum design.

## Preview locally

Run `python3 -m http.server 8000 --directory public` and open http://localhost:8000.

## Deploy on Render

Push this folder's contents to the root of a GitHub repository. In Render, create a Blueprint from that repository to use the included `render.yaml`. For manual setup, create a Static Site, leave Root Directory blank, set Build Command to `true`, and set Publish Directory to `public`.

The site includes the supplied headshot, expandable faculty roles, a psychology evidence-check activity, and a browser print view for the résumé. No build dependencies are required. For an existing Render deployment linked to GitHub, commit the extracted files at the existing repository root and push to the deploy branch.
