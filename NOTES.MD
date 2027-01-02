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

<hr />

# DURABLE EXECUTION

- Durable execution refers to the ability of a system to continue executing processes in a resilient and fault-tolerant way,

independent of client or server disconnections.

It involves checkpointing and the ability to resume sessions after interruptions, ensuring that processes can recover and pick up where they left off even if systems go down or connections are lost.

## Why is idempotency important in distributed computing actions?

- Idempotency ensures that if an action or step runs multiple times, it produces the same result without unintended side effects.

This is critical because if a system crashes and restarts, you don't want destructive actions (like sending a message or transferring money) to be executed multiple times. 

Idempotent actions can be safely retried without causing duplicate operations.

## a common example of distributed computing that most developers are familiar with?

- CI/CD (Continuous Integration/Continuous Deployment) systems are a common example of distributed computing. 

They run on separate systems and processes, communicate back to platforms like GitHub, have multiple stages that can be retried or replayed, use caching, and update statuses asynchronously regardless of whether someone is watching. 

They can also recover and resume if the CI/CD system goes down.

- Storing workflow steps in a database allows the system to record the inputs and outputs of each step. If a workflow fails or the system crashes, it can replay the workflow by checking the database to see which steps were already completed and skip them, avoiding redundant or duplicate operations. This provides persistence and enables recovery from failures.