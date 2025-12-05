# Hyve MinIO Package - API

## Table of contents

- [Introduction](#introduction)
- [Notes](#notes)
- [Usage](#usage)
- [Admin Client](#admin-client)
- [Core Client](#core-client)

## Introduction

## Notes

## Usage

## Admin Client

- ### Alias

  - **Export**: This function will return the alias config for the given alias. If no alias is passed then it will use the alias set when initiating the class - if a dest_path is passed then the alias config will be saved to the dest_path.

    ```typescript
    await minio.alias.export(alias?, dest_path?);
    ```

  - **Import**: This function will create an alias in the connected minio client based on the config within a file found at file_path.

    ```typescript
    await minio.alias.import(alias, file_path);
    ```

  - **List**: This function will return a list of available aliases assigned to the connected minio client.

    ```typescript
    await minio.alias.list();
    ```

  - **Remove**: This function will remove / delete the alias for the connected minio client. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.alias.remove(alias?);
    ```

  - **Set**: This function will create an alias for the connected minio client.

    ```typescript
    await minio.alias.set(alias, endpoint, port, access_key, secret_key);
    ```

- ### Group

  - **Add**

  - **Add User**

  - **Disable**

  - **Enable**

  - **Info**

  - **List**

  - **Remove**

  - **Remove User**

- ### User

  - **Add**: This function creates a new user for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.add(username, password, alias?)
    ```

  - **Disable**: This function disables a user for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.disable(username, alias?)
    ```

  - **Enable**: This function enables a user for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.enable(username, alias?)
    ```

  - **Info**: This function retrieves the data associated with a user for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.info(username, alias?)
    ```

  - **List**: This command lists all the users for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.list(alias?)
    ```

  - **Remove**: This command removes / deletes a user for the given alias. If no alias is passed then it will use the alias set when initiating the class.

    ```typescript
    await minio.user.remove(username, alias?)
    ```

## Core Client

- ### Bucket

  - \*\*Disk U
