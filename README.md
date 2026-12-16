# Muskoka Digital Boost

[View the live website on GitHub Pages](https://muskoka-boost.github.io/muskokadigitalboost-higgsfield/). GitHub Actions publishes the site from `main`.

## Development preview

[Open the private preview in a new GitHub Codespace](https://github.com/codespaces/new?repo=1498105721&ref=main). Sign in as the GitHub account that owns the Codespace. GitHub uses that sign-in to protect the forwarded preview.

The first start installs the locked dependencies and builds the website. In the Codespace, open **Ports**, then **Private website preview (4173)**. Keep its visibility set to **Private**. The preview is available while the Codespace is running. [Resume an existing Codespace](https://github.com/codespaces) to reuse it.

To preview a newer revision in an existing Codespace, switch to the revision you want and run:

    bash .devcontainer/build-preview.sh

The development preview uses the same Formspree inquiry form as the live website. The Higgsfield review inbox is outside the served directory.
