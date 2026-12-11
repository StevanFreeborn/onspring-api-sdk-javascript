/**
 * @enum FilterOperators - The operators that can be used in a query filter
 */
export enum FilterOperators {
  /**
   * The equal operator
   * @type {string}
   * @remarks Can be used with text, auto-number, date, and number fields as well as their formula equivalents.
   */
  Equal = 'eq',

  /**
   * The not equal operator
   * @type {string}
   * @remarks Can be used with text, auto-number, date, and number fields as well as their formula equivalents.
   */
  NotEqual = 'ne',

  /**
   * The contains operator
   * @type {string}
   * @remarks Can be used with list fields as well as their formula equivalents.
   */
  Contains = 'contains',

  /**
   * The is null operator
   * @type {string}
   * @remarks Can be used with text, date, and number fields as well as their formula equivalents.
   */
  IsNull = 'isnull',

  /**
   * The not null operator
   * @type {string}
   * @remarks Can be used with text, date, and number fields as well as their formula equivalents.
   */
  NotNull = 'notnull',

  /**
   * The greater than operator
   * @type {string}
   * @remarks Can be used with auto-number, date, and number fields as well as their formula equivalents.
   */
  GreaterThan = 'gt',

  /**
   * The less than operator
   * @type {string}
   * @remarks Can be used with auto-number, date, and number fields as well as their formula equivalents.
   */
  LessThan = 'lt',

  /**
   * The and operator
   * @type {string}
   * @remarks Can be used to create compound filters.
   */
  And = 'and',

  /**
   * The or operator
   * @type {string}
   * @remarks Can be used to create compound filters.
   */
  Or = 'or',

  /**
   * The not operator
   * @type {string}
   * @remarks Can be used to negate a filter and create compound filters.
   */
  Not = 'not',
}
