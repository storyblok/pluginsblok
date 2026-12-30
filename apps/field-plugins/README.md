<img src="https://a.storyblok.com/f/51376/x/19b4879a86/logo.svg" width="200" alt="Storyblok Logo">

# Field-type Examples

A collection of field-types for Storyblok created by the community. Read more about creating field-types [here](https://www.storyblok.com/docs/plugins/field-plugins)

<!-- AUTO-GENERATED-CONTENT:START (TOC:collapse=true&collapseText=Table of Content) -->
<details>
<summary>Table of Content</summary>

- [Examples](#examples)
- [Example Repositories](#example-repositories)
- [Contributing](#contributing)

</details>
<!-- AUTO-GENERATED-CONTENT:END -->

## Examples

Each example contains a `README.md` with an explanation about the field-type.

<!-- AUTO-GENERATED-CONTENT:START (EXAMPLE_TABLE)  -->
| Example  | Author |
|:-------|:------:|
| **[Annotated Image](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/annotated-image)** <br/> Simple Image Maps for tutorials | [Christian Zoppi](https://github.com/christianzoppi) |
| **[Code Block](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/code-block)** <br/> A lightweight text editor tailored for developers and content creators | [Johannes Lindgren](https://github.com/johannes-lindgren) |
| **[Folder Selection](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/folder-selection)** <br/> Select folders from the space using a dropdown | [Chakit Arora](https://github.com/arorachakit) |
| **[Hosted Plugin](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/hosted-plugin)** <br/> Allows developers to create and deploy plugins independently of the Storyblok interface | [Eunjae Lee](https://github.com/eunjae-lee) |
| **[Material Icon Selector](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/material-icon-selector)** <br/> Allows users to select any material icon | [Riley MacIsaac](https://github.com/rileymacisaac) |
| **[Palette](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/palette)** <br/> Allow users to select a color from a palette | [Johannes Lindgren](https://github.com/johannes-lindgren) & [Alba Silvente](https://github.com/Dawntraoz) |
| **[Picker Starter](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/picker-starter)** <br/> A starter project for building e-commerce field plugins | [Demetrius Feijóo](https://github.com/demetriusfeijoo) & [Alba Silvente](https://github.com/Dawntraoz) |
| **[Slider](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/slider)** <br/> Allow users to select a number value from a range | [Johannes Lindgren](https://github.com/johannes-lindgren) |
| **[Spotify Search](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/spotify-search)** <br/> A field-type to display a Spotify Search | [Wessel van der Pal](https://github.com/wesssel/) |
| **[Star Rating](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/star-rating)** <br/> Display star ratings | [Demetrius Feijóo](https://github.com/demetriusfeijoo) |
| **[Tags](https://github.com/storyblok/pluginsblok/tree/main/apps/field-plugins/tags)** <br/> Allow users to select multiple arbitrary options in a free-form way | [Demetrius Feijóo](https://github.com/demetriusfeijoo) & [Marcos Henrique Pereira Ramos](https://github.com/marcosh-ramos) |

<!-- AUTO-GENERATED-CONTENT:END -->

## Example Repositories

The following examples live in their own Github repository.

<!-- AUTO-GENERATED-CONTENT:START (COMMUNITY_EXAMPLES_TABLE)-->
| Example | Author |
|:-------|:------:|
| **[Centra Field Plugins](https://github.com/tamasigerald/sb-plugins)** <br/> Pick Centra products, categories, brands or collections, order the products of a bundle, and place products on an image | [tamasigerald](http://github.com/tamasigerald) |
| **[Heroicons Icon Selector ](https://github.com/jpkha/storyblok-fieldtype-heroicons)** <br/> Allows users to select an outline and solid heroicons | [jpkha](http://github.com/jpkha) |
| **[Hotspot Editor](https://github.com/cartok/storyblok-hotspot-editor)** <br/> A Storyblok field-type to create hotspot images | [cartok](http://github.com/cartok) |
| **[Storyblok Meta Image](https://github.com/maoberlehner/storyblok-meta-image)** <br/> A Storyblok field-type plugin which provides an image field with meta data | [maoberlehner](http://github.com/maoberlehner) |
<!-- AUTO-GENERATED-CONTENT:END -->

## Contributing

**Have an example?** Submit a PR or [open an issue](https://github.com/storyblok/pluginsblok/issues). We are happy to accept more examples from the community.

The examples are part of the repository's pnpm workspace and share one lockfile, so install them from the repository root with `pnpm install`. Each example keeps its own `.nvmrc` and has no lockfile, so it still works when copied as a template, with pnpm, npm or Yarn.

<details>
<summary>Adding an example in this repository</summary>

1. Create a new folder for your field-type

2. Add a `README.md` file in your example folder with a markdown table of the following format:

| Name                    | Description       | Author              |
| ----------------------- | ----------------- | ------------------- |
| Name of your field-type | Short description | Your Github profile |

3. Regenerate the README.md with the following command

```bash
pnpm docs:field-plugins
```

4. Open a new pull request with your example. ⚡️
</details>

<details>
<summary>Adding an example in a different repository</summary>

If you want to be listed in the [Example Repositories](#example-repositories), follow these steps:

1. Create a new entry with a `name`, `description`, and `githubUrl` in the `community-examples.json` file.

2. Regenerate the README.md with the following command

```bash
pnpm docs:field-plugins
```

3. Open a new pull request with your example. ⚡️

</details>
