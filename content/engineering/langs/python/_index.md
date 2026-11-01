---
draft: false
toc: true
title: "Python"
description: "Three study notes on how CPython works underneath familiar Python features: threads, method calls, classes and annotations. One explains what free threading changes: with the global interpreter lock disabled, threads can run Python code on several cores, but shared mutable data still needs synchronization. The broadest compares CPython with the JVM, separates annotations from validation and dispatch, and follows method lookup down to CPython's C implementation. The third shows that annotations describe types without enforcing them, and traces how Pydantic turns them into a schema that a Rust validator runs."
linkTitle: "Python"
---
