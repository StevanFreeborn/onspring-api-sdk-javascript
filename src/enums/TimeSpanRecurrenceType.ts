/**
 * @enum TimeSpanRecurrenceType - The type of recurrence for a time span.
 * @type {string}
 */
export enum TimeSpanRecurrenceType {
  /**
   * The time span does not recur.
   * @type {string}
   */
  None = 'None',

  /**
   * The time span recurs until a specific date.
   * @type {string}
   */
  EndByDate = 'EndByDate',

  /**
   * The time span recurs for a specific number of occurrences.
   * @type {string}
   */
  EndAfterOccurrences = 'EndAfterOccurrences',
}
