---
draft: false
toc: true
title: "Four Layers of Engineering Standards"
description: "An engineering standards system can have four layers, from what engineers must do to how effectiveness is measured. The two in between are how repositories and pipelines enforce it, and what a service must satisfy before production. The note is a short draft sketch that names the layers without developing them. It ties the fourth to delivery measures such as deployment frequency, and the third to the contract between an application and the platform that runs it, which the Twelve-Factor App first defined."
document_status: "draft"
linkTitle: "Standards Layers"
---
An engineering standards system can have four layers:

1. What engineers must do.
2. How repositories and pipelines enforce it.
3. What a service must satisfy before production.
4. How effectiveness is measured.

This sketch is the standards-and-enforcement side of [developer experience]({{< ref "engineering/platform/developer-experience" >}}#standards-and-enforcement): layer 3 corresponds to the [app-platform contract]({{< ref "engineering/platform/twelve-factor" >}}), and layer 4 to the [delivery measures]({{< ref "engineering/platform/developer-experience" >}}#measuring-it).
