# Hyve Storage - API Documentation

## Statuses

Below are the statuses that the API can return within the ApiResponse.

### Success Responses:

- `200 -> SUCCESS` -- The api ran as expected with no errors and returns a data value
- `201 -> DB_UPDATED` -- The api ran as expected with no errors but returns no data
- `204 -> NO_CONTENT` -- The api ran as expected with no errors but the request resulted in no content being found ant therefore no data is returned. For example if you call the getAllUsers endpoint and there are no users / the return value from the database is an empty array.
- `222 -> PARTIAL_UPDATE` -- The api ran and the primary function was successful however not all parts of the request were fulfilled. For example on company creation, the company might be created but the update of the user with the relative company_id failed.

### User Error Responses:

- `400 -> BAD` -- The request was made but was missing required data to complete the request.
- `401 -> UNAUTHORISED` -- The request did not have the correct permissions to access the desired endpoint.
- `403 -> FORBIDDEN` -- The request can not be made to the endpoint.
- `404 -> NOT_FOUND` -- The request was made and the required fields were present but no data entry exists that satisfies the request.
- `409 -> CONFLICT` -- The request was made and the required fields were present but there is a conflict. For example if creating a user with a username that already exists, this will lead to a conflict.

### Server Error Responses:

- `500 -> SEVER_ERROR` -- The server failed to process the request.
