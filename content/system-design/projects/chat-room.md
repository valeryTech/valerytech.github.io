---
draft: false
toc: true
title: "Public Chat Room: Interview Report"
description: "A candidate's report of an interview question: design a large-scale public chat room where users drop in, read, send and like messages, then leave. The proposed design keeps immutable messages in an append-only store sharded by room, holds the last 500 or so in a write-through cache, and uses a timer to send them over web sockets every two seconds. The candidate could not explain what happens when more than 500 messages arrive in under two seconds, and proposed a cache bounded by time instead of by count. The report ends by asking for ideas, and no answer is recorded."
linkTitle: "Public Chat Room"
---

Collected interview report with an unresolved question about bursts exceeding a fixed message buffer. The report is preserved below; compare it with the [messaging questions]({{< ref "system-design/elements/messaging" >}}).

I had a SD question to design a public chat room. For something large scale as quora, twitter, reddit, 4chan where users can pop in to a room anytime, read, send, like past/live messages and then exit the chat room, and also see a list of currently running chat rooms. Each chat room can have several 1000s of users at any time.

After laying out reqts-read heavy, where async delays are acceptable, immutable msgs with append only wide columns as a persistent store sharded on chat_room_id.

Focused mostly on the read msgs part, proposed a write through cache, holding the last ~500 msgs in the cache and then run a timer every 2s to scan the web socket ids from another cache (backed by a let's call it socket relation table), dispatch the msgs on the sockets & mark the low water mark for the active clients on that socket relation table. Also TTL the cache to 2s.

The active clients will only see the last ~500 msgs, and if past history is required that will be fetched from the persistent store on demand. And then talked a few mins on book-keeping client entry exit, and also a few mins on ingestion flow.

I was unable to explain what happens when more than 500 msgs comes in <2s. I proposed a time based instead of a count based cache. But follow up questions and me being on shaky ground. Had a reject. Any ideas?
