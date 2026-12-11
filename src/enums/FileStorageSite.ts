/**
 * @enum FileStorageSite - The site where the file is stored.
 */
export enum FileStorageSite {
  /**
   * The file is stored in the internal file storage.
   * @type {string}
   */
  Internal = 'Internal',

  /**
   * The file is stored in OneDrive.
   * @type {string}
   */
  OneDrive = 'OneDrive',

  /**
   * The file is stored in Google Drive.
   * @type {string}
   */
  GoogleDrive = 'GoogleDrive',
}
