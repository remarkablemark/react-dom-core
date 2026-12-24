/// <reference types="vitest/globals" />
import possibleStandardNamesOriginal from '../lib/possibleStandardNames';
import { getPropertyInfo, isCustomAttribute, possibleStandardNames } from '..';

describe('getPropertyInfo', () => {
  it.each([undefined, null])('returns null for %s', (attribute) => {
    expect(getPropertyInfo(attribute)).toBe(null);
  });

  it('gets info for reserved prop', () => {
    expect(getPropertyInfo('children')).toMatchSnapshot();
  });

  it('gets info for different name attribute', () => {
    expect(getPropertyInfo('acceptCharset')).toMatchSnapshot();
  });

  it('gets info for enumerated HTML attribute', () => {
    expect(getPropertyInfo('contentEditable')).toMatchSnapshot();
  });

  it('gets info for enumerated SVG attribute', () => {
    expect(getPropertyInfo('autoReverse')).toMatchSnapshot();
  });

  it('gets info for HTML boolean attribute', () => {
    expect(getPropertyInfo('allowFullScreen')).toMatchSnapshot();
  });

  it('gets info for inert HTML boolean attribute', () => {
    expect(getPropertyInfo('inert')).toMatchSnapshot();
  });

  it('gets info for credentialless HTML boolean attribute', () => {
    expect(getPropertyInfo('credentialless')).toMatchSnapshot();
  });

  it('gets info for blocking attribute', () => {
    expect(getPropertyInfo('blocking')).toMatchSnapshot();
  });

  it('gets info for decode attribute', () => {
    expect(getPropertyInfo('decode')).toMatchSnapshot();
  });

  it('gets info for fetchpriority attribute', () => {
    expect(getPropertyInfo('fetchpriority')).toMatchSnapshot();
  });

  it('gets info for importance attribute', () => {
    expect(getPropertyInfo('importance')).toMatchSnapshot();
  });

  it('gets info for loading attribute', () => {
    expect(getPropertyInfo('loading')).toMatchSnapshot();
  });

  it('gets info for popover boolean attribute', () => {
    expect(getPropertyInfo('popover')).toMatchSnapshot();
  });

  it('gets info for popovertarget attribute', () => {
    expect(getPropertyInfo('popovertarget')).toMatchSnapshot();
  });

  it('gets info for popovertargetaction attribute', () => {
    expect(getPropertyInfo('popovertargetaction')).toMatchSnapshot();
  });

  it('gets info for DOM property', () => {
    expect(getPropertyInfo('checked')).toMatchSnapshot();
  });

  it('gets for overloaded boolean', () => {
    expect(getPropertyInfo('capture')).toMatchSnapshot();
  });

  it('gets info for HTML attribute that must be a positive number', () => {
    expect(getPropertyInfo('cols')).toMatchSnapshot();
  });

  it('gets info for HTML attribute that must be a number', () => {
    expect(getPropertyInfo('rowSpan')).toMatchSnapshot();
  });

  it('gets info for SVG attribute that need special casing', () => {
    expect(getPropertyInfo('accent-height')).toMatchSnapshot();
  });

  it('gets info for SVG attribute with the xlink namespace', () => {
    expect(getPropertyInfo('xlink:actuate')).toMatchSnapshot();
  });

  it('gets info for SVG attribute with the xml namespace', () => {
    expect(getPropertyInfo('xml:base')).toMatchSnapshot();
  });

  it('gets info for attribute that exists both in HTML and SVG', () => {
    expect(getPropertyInfo('tabIndex')).toMatchSnapshot();
  });

  it('gets info for attributes that accept URLs', () => {
    expect(getPropertyInfo('xlinkHref')).toMatchSnapshot();
    expect(getPropertyInfo('src')).toMatchSnapshot();
  });
});

describe('isCustomAttribute', () => {
  it.each([
    // expected, attribute
    [false, undefined as unknown as string],
    [false, null as unknown as string],
    [false, ''],
    [false, 'dataaria'],
    [false, 'aria'],
    [true, 'aria-'],
    [true, 'aria-live'],
    [false, 'aria-live="polite"'],
    [false, 'data'],
    [true, 'data-'],
    [true, 'data-foo'],
    [false, 'data-foo="bar"']
  ])('returns %s for %s', (expected, attribute) => {
    expect(isCustomAttribute(attribute)).toBe(expected);
  });
});

describe('possibleStandardNames', () => {
  it('matches properties', () => {
    for (const [standardName, propName] of Object.entries(
      possibleStandardNamesOriginal
    )) {
      expect(possibleStandardNames[standardName]).toBe(propName);
    }
  });
});
