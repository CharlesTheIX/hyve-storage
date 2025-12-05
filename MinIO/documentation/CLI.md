# Hyve MinIO Package - CLI Controller

## Table of contents

- [Introduction](#introduction)
- [Notes](#notes)
- [Usage](#usage)
- [Admin Commands](#admin-commands)
  - [User](#user)
  - [Group](#group)
- [Core Commands](#core-commands)
  - [Alias](#alias)
  - [Batch](#batch)
  - [Bucket](#bucket)
  - [Object](#object)

## Introduction

For commands to work, the machine running the commands must have the MinIO aistore cli tool installed and accessible by the **Commander** wrapper. To test if the tool is installed on the machine then you can run the following command:

```bash
mc --version
```

The response should look something like the following: mc version RELEASE.2025-08-13T08-35-41Z (commit-id=7394ce0dd2a80935aded936b09fa12cbb3cb8096) Runtime: go1.24.6 windows/amd64 Copyright (c) 2015-2025 MinIO, Inc. License GNU AGPLv3 <https://www.gnu.org/licenses/agpl-3.0.html>

If you do not have it installed then [see here](https://docs.min.io/enterprise/aistor-object-store/installation/) to view the installation documentation.

> ---
>
> _`DEVELOPER NOTE`_
>
> _Be aware that you may need to add this to your PATH. When setting this up on macOS and Linux I had no such issues, however when installing on Windows I had to add to the PATH and priorities it of a command that shared the same 'mc' alias_
>
> ---

This packaged allows the user to pass opts down from the parent **Commander** cli wrapper ([View the Hyve CLI README.md for more information](../cli/README.md)).

Allowed global options:

- `-a` | `--auto` - Removes the user input prompts so that all args are passed in the command
- `-c` | `--confirm` - Provides the user with a confirmation prompt before command execution
- `--json` - Return the minio data in JSON format

## Notes

In the examples below, the commands are being run in their default mode (no flags included). This means that if a user runs the commands in the examples then the user will be prompted for values if they are not present in the command.

If the user chooses the use the `--auto` then:

- Values within angle braces (`<>`) are required
- Values within square braces (`[]`) are optional
- Flags are listed in curly braces (`{}`)

Additionally in the examples below the **root command** being used is 'hyve minio'. No global options are being passed within the examples

All commands have the following default behaviour:

**Default / Help**: If there is no subcommand or the 'help' subcommand is passed, the command help will be returned to the user.

```bash
hyve minio <COMMAND>
# or
hyve minio <COMMAND> help
```

## Usage

## Admin Commands

- ### User

  _This command enables the user to manage the users associated with an alias._

  - **Add**: This command creates a new user for the given alias.

    ```bash
    hyve minio user add <alias> <username> <password>

    # hyve minio user add
    # hyve --confirm minio user add
    # hyve --auto minio user add test_alias test_user s0M3Pa55w0rd
    ```

  - **Disable**: This command disables a user for the given alias.

    ```bash
    hyve minio user disable <alias> <username>

    # hyve minio user disable
    # hyve --confirm minio user disable
    # hyve --auto minio user disable test_alias test_user
    ```

  - **Enable**: This command enables a user for the given alias.

    ```bash
    hyve minio user enable <alias> <username>

    # hyve minio user enable
    # hyve --confirm minio user enable
    # hyve --auto minio user enable test_alias test_user
    ```

  - **Info**: This command retrieves the data associated with a user for the given alias.

    ```bash
    hyve minio user info <alias> <username>

    # hyve minio user info
    # hyve --confirm minio user info
    # hyve --auto minio user info test_alias test_user
    ```

  - **List**: This command lists all the users for the given alias.

    ```bash
    hyve minio user list <alias>

    # hyve minio user list
    # hyve --confirm minio user list
    # hyve --auto minio user list test_alias
    ```

  - **Remove**: This command removes / deletes a user for the given alias.

    ```bash
    hyve minio user remove <alias> <username>

    # hyve minio user remove
    # hyve --confirm minio user remove
    # hyve --auto minio user remove test_alias test_user
    ```

- ### Group

  _This command enables the user to manage the user groups associated with an alias._

  - **Add**: This command creates a new user group for the given alias. When setting up a new group you are able to add multiple users to the group by adding them to the end of the command separated by spaces.

    ```bash
    hyve minio group add <alias> <group> <username_1> [username_2 username_3 ...]

    # hyve minio group add
    # hyve --confirm minio group add
    # hyve --auto minio group add test_alias test_group username_1 username_2 username_3 ...
    ```

  - **Add User**: This command is almost identical to the 'Add' command above except it has been constructed to just add a single user to a group for a given alias.

    ```bash
    hyve minio group add_user <alias> <group> <username>

    # hyve minio group add_user
    # hyve --confirm minio group add_user
    # hyve --auto minio group add_user test_alias test_group username
    ```

  - **Disable**: This command is used to disable a group for a given alias.

    ```bash
    hyve minio group disable <alias> <group>

    # hyve minio group disable
    # hyve --confirm minio group disable
    # hyve --auto minio group disable test_alias test_group
    ```

  - **Enable**: This command is used to enable a group for a given alias.

    ```bash
    hyve minio group enable <alias> <group>

    # hyve minio group enable
    # hyve --confirm minio group enable
    # hyve --auto minio group enable test_alias test_group
    ```

  - **Info**

  - **List**

  - **Remove**

  - **Remove User**

## Core Commands

- ### Alias

  _This command enables the user to manage the alias stored on a server using the MinIO mc CLI tool._

  - **Export**: This command gets the data for the given alias. If a 'dest_path' is provided then the data will attempt to write the data to that path.

    ```bash
    hyve minio alias export <alias> [dest_path]

    # hyve minio alias export
    # hyve --confirm minio alias export
    # hyve --auto minio alias export test_alias [dest_path]
    ```

  - **Import**: This command creates an alias from the JSON data within the 'file_path'.

    ```bash
    hyve minio alias import <alias> <file_path>

    # hyve minio alias import
    # hyve --confirm minio alias import
    # hyve --auto minio alias import test_alias file_path
    ```

  - **List**: This command lists the available aliases.

    ```bash
    hyve minio alias list

    # hyve minio alias list
    # hyve --confirm minio alias list
    # hyve --auto minio alias list
    ```

  - **Remove**: This command removes the given alias.

    ```bash
    hyve minio alias remove <alias>

    # hyve minio alias remove
    # hyve --confirm minio alias remove
    # hyve --auto minio alias remove test_alias
    ```

  - **Set**: This command create a new alias.

    ```bash
    hyve minio alias set <alias> <uri> <user> <password>

    # hyve minio alias set
    # hyve --confirm minio alias set
    # hyve --auto minio alias set test_alias http://localhost:9000 test_user test_password
    ```

- ### Batch

//TODO

- ### Bucket

  _This command enables the user to manage the buckets for a given alias._

  - **Disk Usage**: This command gets the disk usage and object count for the given alias and bucket_name.

    ```bash
    hyve minio bucket disk_usage <alias> <bucket_name>

    # hyve minio bucket disk_usage
    # hyve --confirm minio bucket disk_usage
    # hyve --auto minio bucket disk_usage test_alias test_bucket
    ```

  - **List**: This command lists all the buckets for the given alias.

    ```bash
    hyve minio bucket list <alias>

    # hyve minio bucket list
    # hyve --confirm minio bucket list
    # hyve --auto minio bucket list test_alias
    ```

  - **Make**: This command crates a bucket for the given alias with the given bucket_name.

    ```bash
    hyve minio bucket make <alias> <bucket_name> { --ignore-existing | --with-lock | -- with-versioning }

    # hyve minio bucket make
    # hyve --confirm minio bucket make
    # hyve --auto minio bucket make test_alias test_bucket --ignore-existing --with-lock --with-versioning
    ```

- ### Object

//TODO
