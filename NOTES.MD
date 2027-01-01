# HARNESS ENGINEERING

## The `runtime` file is the core of the harness where the agent runs.

It serves as the agent's environment, similar to how a game has a game loop - this is the agent loop where the agent executes.

## WebSockets used as the transport layer for distributed agents instead of Server-Sent Events (SSE)?

- WebSockets are used because they provide bidirectionality,

- Allowing fire-and-forget operations with events returned asynchronously.

- Since the agent is a `durable execution layer` that is distributed, WebSockets enable communication back to any connected client, which is necessary for distributed computing patterns.

## The purpose of the emit pattern in distributed agent systems?

used to notify any interested parties that an event has occurred, without waiting for a response.

It's `a common pattern` in distributed computing that allows components to communicate events asynchronously across the system.

## `SHARED` FOLDER

The shared folder defines all the events that will be `fired from the runtime` and `listened to by clients`.

This `centralized event definition` ensures consistent communication between the `distributed components` of the agent system.

## BASIC AGENT LOOP HAS PRODUCTION PROBLEM

A basic agent loop has several issues for production: 
it's an uncontrolled while loop, 
lacks error handling for failures, 
has no approval layer for critical operations (like spending money), 
and is probabilistic with no guarantees of consistent behavior. 
It also lacks infrastructure for measuring and improving performance through evaluations.
