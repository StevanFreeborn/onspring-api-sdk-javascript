/**
 * @enum RecordValueType - The type of the record value.
 */
export enum RecordValueType {
  /**
   * The record value is a string.
   * @type {string}
   */
  String = 'String',

  /**
   * The record value is an integer.
   * @type {string}
   */
  Integer = 'Integer',

  /**
   * The record value is a decimal.
   * @type {string}
   */
  Decimal = 'Decimal',

  /**
   * The record value is a Date.
   * @type {string}
   */
  Date = 'Date',

  /**
   * The record value is a TimeSpan.
   * @type {string}
   */
  TimeSpan = 'TimeSpan',

  /**
   * The record value is a Guid.
   */
  Guid = 'Guid',

  /**
   * The record value is a list of strings.
   * @type {string}
   */
  StringList = 'StringList',

  /**
   * The record value is a list of integers.
   * @type {string}
   */
  IntegerList = 'IntegerList',

  /**
   * The record value is a list of Guids.
   * @type {string}
   */
  GuidList = 'GuidList',

  /**
   * The record value is a list of attachments.
   * @type {string}
   */
  AttachmentList = 'AttachmentList',

  /**
   * The record value is a list of scoring groups.
   * @type {string}
   */
  ScoringGroupList = 'ScoringGroupList',

  /**
   * The record value is a list of files.
   * @type {string}
   */
  FileList = 'FileList',

  /**
   * The record value is a list of delegates.
   * @type {string}
   */
  DelegateList = 'DelegateList',
}
