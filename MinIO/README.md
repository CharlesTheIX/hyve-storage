# Hyve Storage - MinIO Server Documentation

The API service uses the MinIO dependency `minio`, the documentation for which can be found [here](https://github.com/minio/minio-js)

## Remote Connection

```bash
# SSH connection string for the azure instance:
ssh -i ./azure_minio_shh_key.pem hyveadmin@4.234.131.233

# Make sure that the user running Minio owns the /data directory:
sudo chown -R hyveadmin:hyveadmin /data

# Ensure the user has read, write & execute permissions:
sudo chmod u+rwx /data

# Restart the Minio service
minio server --address 0.0.0.0:9000 /data
```

## MC Commands

Minio mc (the cli tool) [documentation](https://docs.min.io/enterprise/aistor-object-store/reference/cli/)

### Core

| Command             | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| `mc alias`          | Manage host aliases (add, remove, list MinIO/S3 connections). |
| `mc ls`             | List buckets and objects.                                     |
| `mc cp`             | Copy objects between MinIO servers, S3, or local filesystem.  |
| `mc mv`             | Move objects between MinIO servers or local filesystem.       |
| `mc rm`             | Remove objects or buckets.                                    |
| `mc mb`             | Make (create) a new bucket.                                   |
| `mc rb`             | Remove a bucket.                                              |
| `mc cat`            | Display the contents of an object.                            |
| `mc find`           | Search for objects matching conditions.                       |
| `mc du`             | Show disk usage for buckets or prefixes.                      |
| `mc stat`           | Show object or bucket information.                            |
| `mc tree`           | List buckets and objects in a tree view.                      |
| `mc mirror`         | Mirror buckets between MinIO or S3 endpoints.                 |
| `mc cp --recursive` | Recursively copy directories or buckets.                      |
| `mc encrypt`        | Manage encryption configuration.                              |
| `mc share`          | Generate shareable URLs for files.                            |
| `mc policy`         | Manage bucket policies (get, set, list).                      |
| `mc version`        | Show object versioning information.                           |
| `mc diff`           | Compare objects between two buckets.                          |
| `mc watch`          | Watch for object/bucket events.                               |
| `mc ilm`            | Manage lifecycle management policies.                         |
| `mc support`        | Collect diagnostics or send support requests.                 |
| `mc update`         | Check for updates to `mc`.                                    |
| `mc alias set`      | Add a connection to a MinIO/S3 endpoint.                      |
| `mc alias list`     | Show configured aliases.                                      |

### Admin

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `mc admin info`         | Show MinIO server or cluster information.                |
| `mc admin config`       | Manage MinIO server configuration (get, set, history).   |
| `mc admin user`         | Manage users (add, remove, enable, disable, list).       |
| `mc admin group`        | Manage user groups (add, remove, list).                  |
| `mc admin policy`       | Manage access policies (add, remove, assign).            |
| `mc admin service`      | Control MinIO service (restart, stop).                   |
| `mc admin trace`        | Trace HTTP API requests to the server.                   |
| `mc admin top`          | Show server performance stats (e.g., top connections).   |
| `mc admin heal`         | Heal objects and buckets in distributed setups.          |
| `mc admin prometheus`   | Manage Prometheus metrics configuration.                 |
| `mc admin logs`         | View and manage server logs.                             |
| `mc admin update`       | Upgrade MinIO servers in place.                          |
| `mc admin replicate`    | Manage site replication (multi-site bucket replication). |
| `mc admin subnet`       | Register MinIO cluster to SUBNET for monitoring/support. |
| `mc admin bucket`       | Manage bucket settings like versioning, quota, etc.      |
| `mc admin drive`        | Show or manage drive status and healing.                 |
| `mc admin profile`      | Generate performance profiles (CPU, memory, etc.).       |
| `mc admin quota`        | Set and view storage quotas for buckets.                 |
| `mc admin support`      | Collect diagnostic info for troubleshooting.             |
| `mc admin user svcacct` | Manage service accounts tied to users.                   |
| `mc admin trace`        | View live API request traces.                            |

# MinIO Development Kit - Hyve Managed Hosting

## Table of Contents

- [Introduction](#introduction)
- [Dependencies](#dependencies)
- [Linking The Package Locally](#linking-the-package-locally)
- [CLI Controller](#cli-controller)

## Introduction

This Development Kit is designed to be used as an abstraction layer MinIO tools, & therefore requires the MinIO cli tool installed on the local machine ([see here for more information](#dependencies)).

The Kit contains a `MinIO` class that is designed to hold all the available commands that can be utilised, this is the main item within this development kit & is used by the auxiliary functions with in the development kit, such as the `cliParser` (designed as a plugin-like function to be integrated into a node based cli tool).

## Dependencies

This development kit uses the `MinIO` command line tool & it will need to installed & available on the machine this kit is being used.

For more on how to install this tool visit the [MinIO documentation](https://docs.min.io/enterprise/aistor-object-store/reference/cli/).

## Linking The Package Locally

This section assumes that you have pulled the codebase into a local directory:

```bash
# Go to codebase directory
cd ../path/to/hyve-minio

# Build the package
npm run build
# or
yarn build

# Link the package
npm link
# or
yarn link

# Then enter your project directory & link think the package
cd ../path/to/project

npm link hyve-minio
# or
yarn link hyve-minio

# Install the package in the project
npm install ../path/to/hyve-minio/dist
# or
yarn add ../path/to/hyve-minio/dist
```

## CLI Controller

## MinIO Class
