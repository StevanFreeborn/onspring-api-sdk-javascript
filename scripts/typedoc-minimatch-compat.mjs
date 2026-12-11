import { Minimatch } from 'minimatch';

export function load() {
  // typedoc calls Minimatch#matchOne, which minimatch 11 removed. match(f, true)
  // performs the same partial match across all pattern rows.
  if (typeof Minimatch.prototype.matchOne !== 'function') {
    Minimatch.prototype.matchOne = function (file, _pattern, partial) {
      const path = Array.isArray(file) ? file.join('/') : file;
      return this.match(path, partial);
    };
  }
}
