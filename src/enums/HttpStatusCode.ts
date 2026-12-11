/**
 * @enum HttpStatusCode - Enum for HTTP status codes
 */
export enum HttpStatusCode {
  /**
   * The request was successful.
   * @type {number}
   */
  OK = 200,

  /**
   * The request was successful and a new resource was created.
   * @type {number}
   */
  Created = 201,

  /**
   * The request was accepted for processing.
   * @type {number}
   */
  Accepted = 202,

  /**
   * The request was successful but there is no content to return.
   * @type {number}
   */
  NoContent = 204,

  /**
   * The request was invalid.
   * @type {number}
   */
  BadRequest = 400,

  /**
   * The request did not include an authentication token.
   * @type {number}
   */
  Unauthorized = 401,

  /**
   * The request included an authentication token but the token was not valid.
   * @type {number}
   */
  Forbidden = 403,

  /**
   * The requested resource does not exist.
   * @type {number}
   */
  NotFound = 404,

  /**
   * The requested method is not supported for the resource.
   * @type {number}
   */
  MethodNotAllowed = 405,

  /**
   * The request could not be completed due to a conflict with the current state of the resource.
   * @type {number}
   */
  Conflict = 409,

  /**
   * An unexpected error occurred on the server.
   * @type {number}
   */
  InternalServerError = 500,

  /**
   * The requested method is not implemented.
   * @type {number}
   */
  NotImplemented = 501,

  /**
   * The server received an invalid response from an upstream server.
   * @type {number}
   */
  BadGateway = 502,

  /**
   * The server is currently unavailable.
   * @type {number}
   */
  ServiceUnavailable = 503,

  /**
   * The server did not receive a response from an upstream server in a timely manner.
   * @type {number}
   */
  GatewayTimeout = 504,
}
