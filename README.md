# Site Verifier Task for Azure DevOps

<img src="https://site-verifier.gallerycdn.vsassets.io/extensions/site-verifier/239a924b-20fe-46d2-b9b1-f8fb92aae43b/0.0.5/1708973381790/images/icon.png" alt="SiteVerifier Icon" style="width: 200px; height: 200px;">


## Introduction

The **Site Verifier** task is essential for validating web services and APIs within Azure DevOps environments. It ensures the reliability and correctness of services throughout the CI/CD workflows, offering extensive features for comprehensive verification.

## Getting Started

- Installation is straightforward through the Azure DevOps Marketplace.
- A quick start guide provides a basic example configuration for initiating verifications.

- [More Information](https://marketplace.visualstudio.com/items?itemName=site-verifier.239a924b-20fe-46d2-b9b1-f8fb92aae43b)


## Requirements

- The task runs on the agent's **Node.js 24** runner, and falls back to **Node.js 20** (20.19 or newer) on agents that cannot run Node 24.


## Configuration

- Detailed configuration options are provided, including parameters for specifying URLs, expected status codes, authentication methods, request payloads, and response handling.
- Authentication setup includes support for both Basic Authentication and custom header authentication.
- Retry logic and payload verification options are configurable based on endpoint requirements.
- Environment variables are used for securely managing sensitive information such as authentication credentials.

## Examples

- [View Examples](https://marketplace.visualstudio.com/items?itemName=site-verifier.239a924b-20fe-46d2-b9b1-f8fb92aae43b#examples)


## Using Site Verifier in Azure DevOps Release Pipelines

- The task seamlessly integrates into Release pipelines for post-deployment verification.
- Configuration steps include adding the task, configuring parameters, managing pipeline variables and environment variables, and enabling optional logging.
- Advanced configurations allow for customization of retry logic, response handling, and authentication methods.
- Best practices and troubleshooting tips are provided for effective usage and issue resolution.

- [View Examples](https://marketplace.visualstudio.com/items?itemName=site-verifier.239a924b-20fe-46d2-b9b1-f8fb92aae43b#using-site-verifier-in-azure-devops-release-pipelines)

Overall, the **Site Verifier** task offers a comprehensive solution for ensuring the reliability and functionality of web services and APIs within Azure DevOps pipelines, supporting modern CI/CD practices.
