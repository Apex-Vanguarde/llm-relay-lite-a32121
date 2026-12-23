# Llm Relay Lite

A tiny Node.js HTTP service that forwards prompts to a language-model endpoint and caches the answers. It reads a few settings from the environment and keeps the
rest of the code small and easy to follow.

## Install

Clone the repository and install the dependencies with your package manager.

## Usage

Run the main entry point from the repository root.

## Configuration

The access token is read from the `LLM_RELAY_LITE_TOKEN` environment variable,
and the endpoint from `LLM_RELAY_LITE_ENDPOINT`.
