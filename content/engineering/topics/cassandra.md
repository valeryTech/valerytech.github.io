---
draft: false
toc: true
title: "Cassandra Consistency and Availability"
description: "Cassandra is better described as tuneably consistent than as eventually consistent, since you choose the consistency level and weigh it against availability. That is the point of the single passage kept here from Carpenter and Hewitt's Cassandra: The Definitive Guide. It stops just before the book turns to the consistency models themselves. The rest is a short list of links on analytics with Cassandra and Apache Spark."
linkTitle: "Cassandra"
---

Source: [Carpenter and Hewitt 2022](/sources/5ee1889eba910b061e25bdd55c392b21.bin), *Cassandra: The Definitive Guide, Revised Third Edition*.

But as we'll see later, scaling data stores means making certain trade-offs among data consistency, node availability, and partition tolerance. Cassandra is frequently called "eventually consistent," which is a bit misleading. Out of the box, Cassandra trades some consistency in order to achieve total availability. But Cassandra is more accurately termed "tuneably consistent," which means it allows you to easily decide the

level of consistency you require, in balance with the level of availability.

Eventual consistency is one of several consistency models available to architects. Let's take a look at these models so we can understand the trade-offs:

# Analytics


Apache Spark + Cassandra

connector: [datastax/spark-cassandra-connector (GitHub)](https://github.com/datastax/spark-cassandra-connector)

[New Blog Series: Spark - The Pragmatic Bits](https://opencredo.com/blogs/new-blog-series-spark-the-pragmatic-bits/)

[Data Analytics using Cassandra and Spark](https://opencredo.com/blogs/data-analytics-using-cassandra-and-spark/)

<https://www.youtube.com/watch?v=o3TCpSWySJo>

<https://www.youtube.com/watch?v=J-cSy5MeMOA>

datastax

<https://www.youtube.com/watch?v=YjYWsN1vek8>
