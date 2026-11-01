---
draft: false
toc: true
title: "Snowflake ID Generation: Sources"
description: "Three links for studying how Snowflake IDs are generated: a Wikipedia overview, Twitter's archived implementation on GitHub, and a comparison with UUIDs. The list doesn't explain the mechanism or its trade-offs itself. It suggests connecting them to the author's design of a URL shortener, a practice case on this site, where ways of allocating short codes are listed for comparison."
linkTitle: "Snowflake ID"
---

Source collection for studying identifier generation. Connect the mechanism and its trade-offs to the [URL-shortener allocation discussion]({{< ref "system-design/projects/url-shortener/url-shortener" >}}#deep-dives).

- [Snowflake ID overview](https://en.wikipedia.org/wiki/Snowflake_ID#cite_note-10).
- [Archived Twitter Snowflake implementation](https://github.com/twitter-archive/snowflake/tree/b3f6a3c6ca8e1b6847baa6ff42bf72201e2c2231).
- [Snowflake ID and UUID comparison](https://softwaremind.com/blog/the-unique-features-of-snowflake-id-and-its-comparison-to-uuid/).
