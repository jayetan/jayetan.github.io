---
title: 'CCWD App'
summary: 'A Flutter water-service app for CCWD concessionaires, backed by a Node.js/TypeScript API for account, billing, and service information.'
description: 'Built a Flutter mobile app for CCWD concessionaires, with a Node.js/TypeScript API handling account records, billing, consumption data, and service updates.'
order: 10
status: 'Decommissioned'
tags: ['Flutter', 'Dart', 'API', 'Node.js', 'TypeScript']
---

## Overview

CCWD App was a mobile application for concessionaires of Cabanatuan City Water District – Primewater Infrastructure Corp., a water service provider in Cabanatuan City, Nueva Ecija.

It gave customers a way to access their water account information, check bills and payment history, review consumption, and receive service updates without having to rely entirely on in-person or manual channels.

I built the mobile application using Flutter and Dart, with a Node.js/TypeScript API handling the data and communication between the app and CCWD records.

The app has since been decommissioned, so there are no current usage or performance figures to report.

## The problem

Concessionaires needed a convenient way to check account, billing, and service information in one place. However, the existing CCWD records weren't ready to be consumed directly by the application. The data needed to be imported, cleaned, and formatted before it could be used reliably.

This meant the API had to do more than simply return records. It needed to prepare the data for the app so customers could access accurate account details, bills, payment history, and consumption information.

The mobile interface also needed to keep these tasks straightforward, making it easy for customers to find the information they needed without navigating through unnecessary screens.

## What I built

- **Account details.** Made customer account information available through the mobile app.
- **Bill overview.** Added a summary of current and recent bills so customers could check their outstanding balances.
- **Payment history.** Provided access to previous payment records.
- **Water consumption report.** Displayed account consumption information to help customers review their water usage.
- **Payment platforms.** Presented available payment options for settling bills.
- **Water service advisories.** Displayed notices about service interruptions and other water service updates.
- **Water conservation and safety tips.** Included practical guidance on safe and efficient water use.
- **Service requests and reports.** Provided a way for customers to submit service requests or report issues.
- **Data import and cleanup.** Built the Node.js/TypeScript API to import existing CCWD records, clean and format the data, and make it available to the Flutter application.

## Tech stack

Flutter, Dart, Node.js, TypeScript, and a REST-style API.

## Outcome

The app was released as a customer-facing mobile portal for water service information. It brought account details, billing, payment history, consumption reports, advisories, and service requests together in one place.

The application is now decommissioned. No usage metrics, adoption figures, or performance numbers are claimed.

## What I learned

A significant part of this project happened before the data reached the app. Working with existing records meant dealing with inconsistencies and formatting issues that had to be addressed before the information could be useful to customers.

It reinforced how important data preparation is when integrating an existing system with a new application. Every screen depends on the quality of the information behind it.

I also learned to organize features around what customers actually need to do: check a bill, review their consumption, find a payment option, read a service advisory, or report a problem. That made the application more useful than simply exposing the underlying database records.