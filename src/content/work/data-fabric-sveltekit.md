---
title: 'DeltaStream Web Console (SvelteKit)'
summary: 'Led frontend development for DeltaStream’s web console, bringing data stores, streaming pipelines, and infrastructure management into one interface.'
description: 'Frontend development of DeltaStream’s web console using SvelteKit and TypeScript, covering data store connections, stream exploration, SQL pipelines, and infrastructure management.'
order: 5
status: 'Client work'
tags: ['SvelteKit', 'TypeScript', 'Apache Kafka', 'Apache Flink', 'SQL']
---

## Overview

DeltaStream is a serverless platform for real-time data streaming and stream processing, built on Apache Flink. It brings together streaming technologies such as Apache Kafka, AWS Kinesis, and Confluent Cloud under one platform.

I worked as the frontend lead for its web console, built with SvelteKit. The console gives users a place to connect their data stores, explore streams, write SQL queries, build streaming pipelines, and manage their infrastructure.

## The challenge

Working with streaming data involves several different pieces: data stores, streams, SQL pipelines, compute jobs, and infrastructure.

The challenge was bringing these into a single interface without making the experience unnecessarily complicated. Users needed to move between configuring data sources, exploring their data, writing queries, and managing running jobs without feeling like they were working with separate tools.

## What I worked on

I led the frontend development of the DeltaStream web console using SvelteKit and TypeScript.

The work covered the main areas of the platform, including:

- **Data store connections** – Interfaces for connecting and managing external streaming data sources.
- **Stream exploration** – Views for browsing and working with available streams.
- **SQL editor and pipelines** – The interface for writing SQL and building streaming pipelines and materialized views.
- **Infrastructure management** – Managing the resources and running workloads behind the platform.

The frontend had to make these different workflows feel consistent while handling the complexity of the underlying streaming infrastructure.

## Tech stack

SvelteKit, TypeScript, Tailwind, Playwright.

## Outcome

Contributed to the frontend delivery of DeltaStream's web console, helping bring its core data management and stream-processing workflows together in one application.

## What I learned

Building a frontend for a platform like this is different from building a typical dashboard. You're not just displaying data; you're giving users control over systems, resources, and processes running behind the scenes.

A lot of the work comes down to making complex operations understandable without hiding the details users need to work with. That's something I found particularly interesting about this project.