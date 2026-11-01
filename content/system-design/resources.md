---
draft: false
toc: true
title: "System Design Resources"
description: "A link catalog for studying system design: courses, guides and topic maps, engineering talks, video channels, technical blogs, papers and communities. Many of the courses and guides prepare for interviews, among them Hello Interview, System Design for Interviews and Beyond, and interviewing.io, and a separate group of links covers the System Design Fight Club roadmap. The talks are mostly about systems at Facebook, Instagram, Netflix and Amazon, and the paper reading queue holds Dynamo, MapReduce, GFS and TAO. Some entries are kept only as sources to look into or topics to review. The advice is to choose a source for a specific study question and bring what you learn from it back into your practice on design cases."
linkTitle: "Resources"
---

A catalog of the courses, guides, talks, papers, and communities collected in these notes. Choose a source for a specific study question and bring it back into the [practice loop]({{< ref "system-design/interview/study-and-practice" >}}#a-practice-loop).

## Courses and structured material


- **Hello Interview:** [delivery-framework notes]({{< ref "system-design/interview/frameworks/hello-interview" >}}), [worked cases]({{< ref "system-design/projects" >}}), and the [collected video channel](https://www.youtube.com/@hello_interview).
- **System Design for Interviews and Beyond:** [course](https://systemdesignthinking.thinkific.com/courses/system-design-for-interviews-and-beyond) and [video series](https://www.youtube.com/@SystemDesignInterview/videos). The original notes emphasize learning the thought process as well as the concepts.
- **interviewing.io:** [framework notes]({{< ref "system-design/interview/frameworks/interviewing-io" >}}), [interview guidance]({{< ref "system-design/interview/iw-io-interview" >}}), and the [worked-example guide](https://interviewing.io/guides/system-design-interview/part-four#chapter-one).
- **AlgoExpert:** fundamentals and examples courses, plus "Systems Design Interview Tips."
- **Zero To Mastery:** "Master the Coding Interview: System Design + Architecture (Part 1)."
- **DesignGurus:** [system-design interview playbook](https://www.designgurus.io/path/system-design-interview-playbook).
- **TryExponent and Educative:** retained as sources to explore; the original notes include unresolved opinions about depth and curriculum.

## Guides and topic maps


- [Preparing for systems-design and coding interviews -- The Pragmatic Engineer](https://blog.pragmaticengineer.com/preparing-for-the-systems-design-and-coding-interviews/).
- [System Design Patterns](https://github.com/Sairyss/system-design-patterns).
- [System-design interview guide -- TryExponent](https://www.tryexponent.com/blog/system-design-interview-guide).
- [Awesome system-design resources](https://github.com/ashishps1/awesome-system-design-resources).
- [System Design Handbook](https://www.systemdesignhandbook.com) and its [course catalog article](https://www.systemdesignhandbook.com/blog/best-system-design-courses/).
- [Hints for distributed-systems design](https://muratbuffalo.blogspot.com/2023/10/hints-for-distributed-systems-design.html).

### System Design Fight Club


- [Repository and reading guide](https://github.com/systemdesignfightclub/SDFC/tree/main).
- [Roadmap and resource map](https://github.com/systemdesignfightclub/SDFC?tab=readme-ov-file).
- [Website](https://systemdesignfightclub.com).
- [Video channel](https://www.youtube.com/@SDFC/videos).
- [Collected map image](https://camo.githubusercontent.com/c325f72420c916f47a8ca1b1df91c28b853f557722e5f7846abe1e58618b0ac3/68747470733a2f2f692e696d6775722e636f6d2f786346564a61762e706e67).

The preparation notes highlight the roadmap's categories and its senior/staff-level concepts and books as material to review.

## Related technical study


- [Distributed-systems notes]({{< ref "engineering/distributed-systems" >}}) and their [reading list]({{< ref "engineering/distributed-systems/reading" >}}).
- [Database notes]({{< ref "engineering/data/databases" >}}).
- [Architecture style and service boundaries]({{< ref "system-design/elements/boundaries" >}}), including microservices reading.
- **Hussein Nasser:** "Fundamentals of Backend Communications and Protocols" and "Fundamentals of Backend Engineering".
- [Architecture principles and engineering blogs]({{< ref "system-design/design-principles" >}}#models-and-further-reading).
- [NFR and SLO reading list]({{< ref "system-design/nfr/non-functional-requirements" >}}#sources-and-further-study).

## Engineering talks and case studies


- [Scaling Instagram infrastructure](https://www.youtube.com/watch?v=hnpzNAPiC0E&t=669s).
- [Scaling Facebook Live videos](https://www.youtube.com/watch?v=IO4teCbHvZw&t=1692s).
- [Building real-time infrastructure at Facebook -- SREcon 2017](https://www.youtube.com/watch?v=ODkEWsO5I30).
- [TAO: Facebook's distributed data store for the social graph -- USENIX ATC 2013](https://www.youtube.com/watch?v=sNIvHttFjdI).
- [Four Facebook system-design videos -- collected article](https://mlengineer.io/facebook-system-design-interview-4-must-watched-videos-212e07d4fbc2).
- [GitHub engineer video -- topic to review](https://www.youtube.com/watch?v=LeUUxLRdvho).
- [Overview video -- topic to review](https://www.youtube.com/watch?v=F2FmTdLtb_4).
- [Jeff Dean's Stanford talk](https://www.youtube.com/watch?v=modXC5IWTJI).
- [Building a billion-user load balancer at Facebook](https://www.youtube.com/watch?v=bxhYNfFeVF4).
- [Netflix guide to microservices](https://www.youtube.com/watch?v=CZ3wIuvmHeM).
- [Amazon DynamoDB deep dive](https://www.youtube.com/watch?v=HaEPXoXVf2k).

### Video channels and mocks


- [Hello Interview](https://www.youtube.com/@hello_interview).
- [Irtiza Hafiz](https://www.youtube.com/@irtizahafiz).
- [Interview Pen](https://www.youtube.com/@interviewpen).
- [ByteByteGo](https://www.youtube.com/@ByteByteGo).
- [Mock videos and review observations]({{< ref "system-design/interview/mock-interviews" >}}#source-material).

## Technical blogs and papers


- [Company engineering-blog catalog -- TryExponent](https://www.tryexponent.com/courses/system-design-interviews/company-engineering-blogs).
- [Engineering-blog collection -- workat.tech](https://workat.tech/system-design/article/best-engineering-blogs-articles-videos-system-design-tvwa05b8bzzr).
- [Streams and tables -- Confluent](https://www.confluent.io/blog/kafka-streams-tables-part-1-event-streaming/).
- [All-or-none ordered peer-to-peer broadcast](https://levelup.gitconnected.com/system-design-interview-all-or-none-ordered-peer-to-peer-broadcast-45b33fb2f6be).
- [Service-level objectives -- Google SRE book](https://sre.google/sre-book/service-level-objectives/).

Paper reading queue: Amazon Dynamo, Google MapReduce, Google GFS, and Facebook TAO. Read for the problem, assumptions, mechanisms, and trade-offs; compare the design with a case you have attempted.

## Community and discussion


The original preparation plan suggests peer mocks, Discord communities, forums, meetups, LeetCode discussions, and the [collected PM Interview community link](https://launchpass.com/pminterview).

The [original resource catalog]({{< ref "system-design/archive/resources-v0" >}}) retains the earlier ordering, quotations, and unreviewed comments.

## Library sources


- [DeCandia et al. 2007](/sources/da9436e162d5abe60df8b9ef9e4993ea.bin), *Dynamo: Amazon's Highly Available Key-value Store* -- on *Technical blogs and papers*

Further reading:

- [Beyer et al. 2016](/sources/66e3d117bdfddedf20fc8fa46d6753b0.bin), *Site Reliability Engineering: How Google Runs Production Systems*
