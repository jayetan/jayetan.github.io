---
title: 'Agentic HR Chatbot (Google Chat)'
summary: 'An internal HR assistant in Google Chat for leave requests, policy questions, employee lookups, daily announcements, and document management.'
description: 'An internal HR chatbot built with LangChain and LangGraph, featuring server-side PII redaction, input validation, multi-provider failover, scheduled announcements, and optional LangSmith tracing.'
order: 1
status: 'Internal tool'
tags: ['LangGraph', 'LangChain', 'TypeScript', 'Google Chat', 'PII redaction']
# Placeholders: swap the files under public/projects/ for real images, then update the paths here.
cover: '/projects/hr-chatbot.webp'
coverAlt: 'Placeholder for the case study cover image'
coverCaption: 'illustrative example'
---

## Overview

I built an HR assistant that works directly inside Google Chat, giving colleagues a way to handle common HR requests without switching between different tools.

The assistant can:
- Answer questions about company policies
- File and cancel leave requests
- Find employee information
- Check leave schedules
- Send daily announcements
- Manage links to shared documents

A small group of colleagues uses the assistant.

The assistant has two operating modes. In cloud mode, it uses Groq, Google Gemini, and local Ollama as a fallback. In local mode, it uses only Ollama. Both modes use the same agent workflow, tools, guardrails, and data rules. Only the model provider changes.

The assistant shares its data model with the internal HR portal. Both applications use the same employee records, projects, and leave information.

## The problem

HR requests and employee information were already available through an internal HR web application, but accessing them meant navigating to the portal and handling each request there.

I wanted to make these services more accessible by bringing common HR workflows directly into Google Chat, where colleagues already communicate every day.

Since these workflows involve sensitive employee information, integrating an AI assistant also meant addressing how that data is handled. The goal was to provide a convenient chat-based interface to existing HR services without exposing sensitive employee records to third-party AI providers.

## Implementation

### Agent and tools

Built a ReAct agent using LangGraph with 15 tools validated through Zod.

The tools support these tasks:
- File and cancel leave requests
- Show leave history and employee availability
- Show who is on leave for a date or a month
- Find employee information and project assignments
- Show headcount and leave statistics
- Show holidays and HR policies
- Show the status of scheduled jobs
- Find and save links to shared documents

### PII redaction

PII redaction was a primary part of the work. The system must handle sensitive employee data before the data goes to an AI provider.

The system gets employee data from the database. This data includes names, email addresses, phone numbers, departments, job titles, employment statuses, and leave dates. The system replaces each value with a token, for example `«NAME_1»` or `«EMAIL_1»`.

After the model responds, the server puts the original values back.

A token registry is maintained per conversation, allowing the same employee or value to retain its token across follow-up messages. This keeps conversations consistent without exposing the underlying information to the model.

User-provided text is not automatically redacted, so the protection specifically applies to database-derived information.

### Identity and access

The server resolves the identity of the authenticated user from the user's email address. The server adds this identity to the tools when they start.

The model cannot select or supply a `userId`. This prevents the model from acting for another employee.

### Guardrails and validation

Security checks occur before requests go to the model.

- The system uses deterministic checks for prompt-injection attempts before it calls a provider.
- Zod validates the arguments of each tool.
- A recursion limit prevents the agent from getting stuck in repeated tool calls.

### Model providers and failover

The chatbot supports more than one model provider.

In cloud mode, the request order is:
1. Groq
2. Google Gemini
3. Local Ollama

In local mode, requests go directly to Ollama.

The system skips a provider if its API key is not configured. If all available providers fail, the API returns a `503` response and the failure reason. The API does not fail without a message.

### Scheduled HR announcements

Cron jobs run each day at 8:00 AM in the company time zone. The jobs send:
- Daily HR announcements
- Holiday reminders
- Employee birthdays
- Work anniversaries

The `/status` endpoint keeps a record of each job execution. This makes it easy to check if a task ran correctly.

The system uses the same provider chain to generate announcement content. The expected output is a validated JSON object. If generation fails, each field uses a predefined template. Thus, a provider outage does not stop an announcement.

### Leave management

Employees can submit or cancel leave requests in Google Chat.

The system saves each request through Prisma. It then sends an approval card to Google Chat and an email notification to HR.

### Document registry

I added a document registry. It finds and saves shared resources. These resources include Google Docs, Sheets, Slides, Drive, and Notion links.

A new link goes through a preview-and-confirm step before the system saves it. The system assigns document ownership from the authenticated user's email address, not from information that the model supplies.

### Tracing and debugging

I added optional LangSmith tracing. It shows agent execution, tool calls, and model interactions.

Tracing receives the same redacted payloads that the model providers receive. The system can also disable input and output collection fully when necessary.

## Tech stack

- **Backend:** TypeScript, Express
- **Database:** MySQL, Prisma
- **Agent framework:** LangChain.js, LangGraph.js
- **AI providers:** Groq, Google Gemini, Ollama
- **Integration:** Google Chat
- **Scheduling:** Cron
- **Observability:** LangSmith

## Outcome

A small group of colleagues uses the chatbot internally. It is not available to the full company.

The project established a workable method to use LLMs with sensitive HR data. The system does not send database-derived personal information to external providers.

I also added smoke tests. They cover all agent tools, RAG, security refusals, PII redaction, token consistency across multiple conversation turns, and read-only cron status.

## What I learned

Sensitive data changes the design of an AI agent. You cannot add redaction only as the final step before you send a prompt. Redaction affects the data flow between the database, the tools, the agent, and the model. It also affects how the system handles the response.

More than one provider is only one part of agent reliability. Validation, predictable failure handling, and fallback behavior are also important. A system must still operate correctly when a model is not available or returns an unexpected result.

Tracing is important for agentic systems. When you can inspect what the agent does, which tools it calls, and how it gets a result, debugging is much easier. This is especially true when the workflows use employee records.
