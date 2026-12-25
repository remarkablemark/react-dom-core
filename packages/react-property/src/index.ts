// @flow
const {
  CAMELCASE,
  SAME,
  possibleStandardNames: possibleStandardNamesOptimized
} = require('../lib/possibleStandardNamesOptimized');

const ATTRIBUTE_NAME_START_CHAR =
  ':A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD';

const ATTRIBUTE_NAME_CHAR =
  ATTRIBUTE_NAME_START_CHAR + '\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040';

/**
 * Checks whether a property name is a custom attribute.
 *
 * @see https://github.com/facebook/react/blob/15-stable/src/renderers/dom/shared/HTMLDOMPropertyConfig.js#L23-L25
 * @param {string} attribute
 * @returns {boolean}
 */
export const isCustomAttribute: (attribute: string) => boolean =
  RegExp.prototype.test.bind(
    // eslint-disable-next-line no-misleading-character-class
    new RegExp('^(data|aria)-[' + ATTRIBUTE_NAME_CHAR + ']*$')
  );

/**
 * @see https://github.com/facebook/react/blob/v18.2.0/packages/react-dom/src/shared/DOMProperty.js
 */
import {
  RESERVED,
  STRING,
  BOOLEANISH_STRING,
  BOOLEAN,
  OVERLOADED_BOOLEAN,
  NUMERIC,
  POSITIVE_NUMERIC,
  /**
   * @type {(name: string) => PropertyInfo | null}
   */
  getPropertyInfo as getReactDomPropertyInfo
} from 'react-dom/src/shared/DOMProperty';

export {
  RESERVED,
  STRING,
  BOOLEANISH_STRING,
  BOOLEAN,
  OVERLOADED_BOOLEAN,
  NUMERIC,
  POSITIVE_NUMERIC
};

/**
 * @typedef {Object} PropertyInfo
 * @property {boolean} acceptsBooleans
 * @property {string} attributeName
 * @property {string | null} attributeNamespace
 * @property {boolean} mustUseProperty
 * @property {string} propertyName
 * @property {number} type
 * @property {boolean} sanitizeURL
 * @property {boolean} removeEmptyString
 */

/**
 * @param {string} name
 * @param {number} type
 * @param {boolean} mustUseProperty
 * @param {string} attributeName
 * @param {string | null} attributeNamespace
 * @param {boolean} sanitizeURL
 * @param {boolean} removeEmptyString
 * @returns {PropertyInfo}
 */
function PropertyInfoRecord(
  name: string,
  type: number,
  mustUseProperty: boolean,
  attributeName: string,
  attributeNamespace: string | null,
  sanitizeURL: boolean,
  removeEmptyString: boolean
): PropertyInfo {
  return {
    acceptsBooleans:
      type === BOOLEANISH_STRING ||
      type === BOOLEAN ||
      type === OVERLOADED_BOOLEAN,
    attributeName,
    attributeNamespace,
    mustUseProperty,
    propertyName: name,
    type,
    sanitizeURL,
    removeEmptyString
  };
}

const EXTRA_PROPERTIES = {
  blocking: PropertyInfoRecord(
    'blocking',
    STRING,
    false,
    'blocking',
    null,
    false,
    false
  ),

  credentialless: PropertyInfoRecord(
    'credentialless',
    BOOLEAN,
    false,
    'credentialless',
    null,
    false,
    false
  ),

  decode: PropertyInfoRecord(
    'decode',
    STRING,
    false,
    'decode',
    null,
    false,
    false
  ),

  fetchpriority: PropertyInfoRecord(
    'fetchpriority',
    STRING,
    false,
    'fetchpriority',
    null,
    false,
    false
  ),

  importance: PropertyInfoRecord(
    'importance',
    STRING,
    false,
    'importance',
    null,
    false,
    false
  ),

  inert: PropertyInfoRecord(
    'inert',
    BOOLEAN,
    false,
    'inert',
    null,
    false,
    false
  ),

  loading: PropertyInfoRecord(
    'loading',
    STRING,
    false,
    'loading',
    null,
    false,
    false
  ),

  popover: PropertyInfoRecord(
    'popover',
    BOOLEAN,
    false,
    'popover',
    null,
    false,
    false
  ),

  popovertarget: PropertyInfoRecord(
    'popovertarget',
    STRING,
    false,
    'popovertarget',
    null,
    false,
    false
  ),

  popovertargetaction: PropertyInfoRecord(
    'popovertargetaction',
    STRING,
    false,
    'popovertargetaction',
    null,
    false,
    false
  )
};

/**
 * @param {string} name
 * @returns {PropertyInfo | null}
 */
export function getPropertyInfo(name) {
  if (Object.prototype.hasOwnProperty.call(EXTRA_PROPERTIES, name)) {
    return EXTRA_PROPERTIES[name];
  }
  return getReactDomPropertyInfo(name);
}

/**
 * @type {Record<string, string>}
 */
export const possibleStandardNames: Record<string, string> = Object.assign(
  {},

  Object.keys(possibleStandardNamesOptimized).reduce(
    (accumulator, standardName) => {
      const propName = possibleStandardNamesOptimized[standardName];

      if (propName === SAME) {
        accumulator[standardName] = standardName;
      } else if (propName === CAMELCASE) {
        accumulator[standardName.toLowerCase()] = standardName;
      } else {
        accumulator[standardName] = propName;
      }

      return accumulator;
    },
    {}
  ),

  Object.keys(EXTRA_PROPERTIES).reduce((accumulator, key) => {
    accumulator[key] = EXTRA_PROPERTIES[key].propertyName;
    return accumulator;
  }, {})
);
