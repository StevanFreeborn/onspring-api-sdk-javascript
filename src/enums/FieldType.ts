/**
 * @enum FieldType - The type of field.
 */
export enum FieldType {
  /**
   * The field is a text field.
   * @type {string}
   */
  Text = 'Text',

  /**
   * The field is a number field.
   * @type {string}
   */
  Number = 'Number',

  /**
   * The field is a autonumber field.
   * @type {string}
   */
  AutoNumber = 'AutoNumber',

  /**
   * The field is a date field.
   * @type {string}
   */
  Date = 'Date',

  /**
   * The field is a timespan field.
   * @type {string}
   */
  TimeSpan = 'TimeSpan',

  /**
   * The field is a list field.
   * @type {string}
   */
  List = 'List',

  /**
   * The field is a reference field.
   * @type {string}
   */
  Reference = 'Reference',

  /**
   * The field is a survey reference field.
   * @type {string}
   */
  SurveyReference = 'SurveyReference',

  /**
   * The field is a survey group scoring field.
   * @type {string}
   */
  SurveyGroupScoring = 'SurveyGroupScoring',

  /**
   * The field is a survey campaign field.
   * @type {string}
   */
  SurveyCampaign = 'SurveyCampaign',

  /**
   * The field is a survey unified answer field.
   * @type {string}
   */
  SurveyUnifiedAnswer = 'SurveyUnifiedAnswer',

  /**
   * The field is a survey delegation field.
   */
  SurveyDelegation = 'SurveyDelegation',

  /**
   * The field is a attachment field.
   * @type {string}
   */
  Attachment = 'Attachment',

  /**
   * The field is a image field.
   * @type {string}
   */
  Image = 'Image',

  /**
   * The field is a formula field.
   * @type {string}
   */
  Formula = 'Formula',
}
