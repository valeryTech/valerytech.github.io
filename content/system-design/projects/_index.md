---
draft: false
toc: true
title: "System Design Practice Cases"
description: "Practice exercises that each ask you to design one named system, grouped by how much material has been collected for it. The URL shortener, Dropbox, Ticketmaster, the rate limiter and Instagram have substantial material. The focused and partial exercises include TikTok, code deployment, a job scheduler, a public chat room and a key-value store, and five more systems are only queued prompts with no design yet. The grouping describes the notes and is not a judgment that a design is complete or validated. Attempt a case before reading its walkthrough, record your own design with the case template, and use the mock-review questions to find the next gap."
linkTitle: "Practice Cases"
---

Attempt a case before reading its walkthrough. Use the [Case Template]({{< ref "system-design/projects/case-template" >}}) to record your own design, and the [mock-review questions]({{< ref "system-design/interview/mock-interviews" >}}) to identify the next gap.

The status below describes the notes, not a judgment that a design is complete or validated.

## Cases with substantial material


| Case | Material and focus |
| --- | --- |
| [URL shortener]({{< ref "system-design/projects/url-shortener" >}}) | Personal design, NFR explorations, implementation notes, and earlier alternatives. Read/write paths, redirects, identifiers, and caching. |
| [Dropbox]({{< ref "system-design/projects/dropbox" >}}) | Personal preparation notes plus a source walkthrough. Large files, metadata, synchronization, and sharing. |
| [Ticketmaster]({{< ref "system-design/projects/ticketmaster" >}}) | Source walkthrough with additional notes. Booking, reservations, contention, and high-demand events. |
| [Rate_limiter]({{< ref "system-design/projects/rate-limiter" >}}) | Reading notes and design outline, with enforcement across nodes and limits by tier. |
| [Instagram]({{< ref "system-design/projects/instagram" >}}) | Collected discussion and prompts for further processing. |

## Focused and partial exercises


| Case | Current material |
| --- | --- |
| [TikTok]({{< ref "system-design/projects/tik-tok" >}}) | Requirements-gathering example: objects, mutability, and access patterns. |
| [Code_deployment]({{< ref "system-design/projects/code-deployment" >}}) | Requirements, artifact types, API, and scale assumptions. |
| [Job Scheduler]({{< ref "system-design/projects/job-scheduler" >}}) | Early requirements, open workload questions, and a first design sketch with leases and a single active scheduler. |
| [Public chat room]({{< ref "system-design/projects/chat-room" >}}) | Interview report with an unresolved burst-handling question. |
| [Key Value Store]({{< ref "system-design/projects/key-value-store" >}}) | Cache write policies and a Dynamo-style design: consistent hashing, quorums, hinted handoff, anti-entropy, and version vectors. |
| [interviewing.io worked example]({{< ref "system-design/projects/interviewing-io-example" >}}) | Source pointer to the guide's end-to-end example. |

## Queued prompts


These entries do not yet contain a design: [interviewing.io product]({{< ref "system-design/projects/interviewing-io" >}}), [Live Commenting]({{< ref "system-design/projects/live-commenting" >}}), [Online File Storage]({{< ref "system-design/projects/online-file-storage" >}}), [Spotify]({{< ref "system-design/projects/spotify" >}}), and [Whatsapp]({{< ref "system-design/projects/whatsapp" >}}).

## Reusable technical material


- [Building blocks by design question]({{< ref "system-design/elements" >}}): each hub lists the cases that use its patterns.
- [Messaging and events]({{< ref "system-design/elements/messaging" >}}).
- [Snowflake ID sources]({{< ref "system-design/projects/infra/snowflake-id" >}}).
