import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AGENCY_SERVICES,
  EDITORIAL_LOOKBOOK,
  HOME_SERVICES,
  PROJECTS,
  STUDIO_BOOTH_PHOTOS,
  TEAM_MEMBERS,
} from '../data/siteData.ts';
import {
  formatCardNumber,
  formatExpiry,
  hasValidationErrors,
  validateCheckoutPayment,
  validateContactForm,
} from './contactValidation.ts';
import { isEditableElement, shouldBlockMediaShortcut } from './mediaProtection.ts';
import { isNavActive, parsePathname, shouldExpandNavPill } from './navigation.ts';
import {
  DEFAULT_THEME,
  getThemeHeroImageSrc,
  getThemeLogoSrc,
  parseStoredTheme,
  toggleTheme,
} from './theme.ts';

test('shouldExpandNavPill triggers cleanly past the top hero scroll threshold', () => {
  assert.equal(shouldExpandNavPill(0), false);
  assert.equal(shouldExpandNavPill(48), false);
  assert.equal(shouldExpandNavPill(49), true);
  assert.equal(shouldExpandNavPill(320), true);
});

test('parsePathname resolves primary English tattoo studio routes and query params', () => {
  assert.deepEqual(parsePathname('/'), { page: 'home' });
  assert.deepEqual(parsePathname('/gallery'), { page: 'work' });
  assert.deepEqual(parsePathname('/gallery/'), { page: 'work' });
  assert.deepEqual(parsePathname('/gallery/2'), { page: 'work-detail', id: '2' });
  assert.deepEqual(parsePathname('/styles', '?style=02'), { page: 'services', highlight: '02' });
  assert.deepEqual(parsePathname('/studio'), { page: 'about' });
  assert.deepEqual(parsePathname('/book', '?project=Fine%20Line'), {
    page: 'contact',
    topic: 'Fine Line',
  });
});

test('parsePathname preserves legacy fallback routes and falls back to home for unknown paths', () => {
  assert.deepEqual(parsePathname('/galerie'), { page: 'work' });
  assert.deepEqual(parsePathname('/galerie/2'), { page: 'work-detail', id: '2' });
  assert.deepEqual(parsePathname('/atelier'), { page: 'about' });
  assert.deepEqual(parsePathname('/reserver', '?projet=Fine%20Line'), {
    page: 'contact',
    topic: 'Fine Line',
  });
  assert.deepEqual(parsePathname('/work'), { page: 'work' });
  assert.deepEqual(parsePathname('/work/3'), { page: 'work-detail', id: '3' });
  assert.deepEqual(parsePathname('/services', '?service=04'), { page: 'services', highlight: '04' });
  assert.deepEqual(parsePathname('/about'), { page: 'about' });
  assert.deepEqual(parsePathname('/contact', '?topic=Blackwork'), {
    page: 'contact',
    topic: 'Blackwork',
  });
  assert.deepEqual(parsePathname('/nonexistent'), { page: 'home' });
});

test('isNavActive keeps Gallery active on project monograph routes', () => {
  assert.equal(isNavActive({ page: 'work-detail', id: '1' }, 'work'), true);
  assert.equal(isNavActive({ page: 'work-detail', id: '1' }, 'services'), false);
  assert.equal(isNavActive({ page: 'services', highlight: '01' }, 'services'), true);
  assert.equal(isNavActive({ page: 'about' }, 'about'), true);
  assert.equal(isNavActive({ page: 'contact' }, 'contact'), true);
});

test('theme helpers parse stored noir/orange themes safely, toggle symmetrically, and map logos', () => {
  assert.equal(DEFAULT_THEME, 'noir');
  assert.equal(parseStoredTheme('noir'), 'noir');
  assert.equal(parseStoredTheme('orange'), 'orange');
  assert.equal(parseStoredTheme(null), 'noir');
  assert.equal(parseStoredTheme(undefined), 'noir');
  assert.equal(parseStoredTheme('purple'), 'noir');
  assert.equal(toggleTheme('noir'), 'orange');
  assert.equal(toggleTheme('orange'), 'noir');
  assert.equal(getThemeLogoSrc('noir'), '/assets/aistudio/image_5e1a1334.png');
  assert.equal(getThemeLogoSrc('orange'), '/assets/aistudio/image_a26f38bd.png');
  assert.equal(getThemeHeroImageSrc('noir'), '/assets/aistudio/image_649612c6.png');
  assert.equal(getThemeHeroImageSrc('orange'), '/assets/aistudio/image_2be59798.png');
});

test('validateContactForm rejects empty or invalid tattoo booking fields with English messages', () => {
  const emptyErrors = validateContactForm({
    name: '   ',
    email: '',
    placement: '',
    style: '',
    budget: '',
    message: 'short',
  });

  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name?.includes('full name'));
  assert.ok(emptyErrors.email?.includes('email'));
  assert.ok(emptyErrors.message?.includes('10 characters'));

  const badEmailErrors = validateContactForm({
    name: 'Elena Vance',
    email: 'not-an-email',
    placement: 'Forearm',
    style: 'Fine Line',
    budget: '500-900',
    message: 'I would like a fine-line botanical piece on my left forearm.',
  });
  assert.equal(hasValidationErrors(badEmailErrors), true);
  assert.ok(badEmailErrors.email?.includes('valid email'));
  assert.equal(badEmailErrors.name, undefined);
  assert.equal(badEmailErrors.message, undefined);
});

test('validateContactForm accepts valid tattoo booking submissions', () => {
  const errors = validateContactForm({
    name: 'Soren Delacroix',
    email: 'soren@example.com',
    placement: 'Outer Forearm',
    style: 'Micro-Realism',
    budget: '900-1500',
    message: 'I would like a classical marble bust in micro-realism, around 5 inches tall.',
  });

  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('checkout payment formatters and validators handle card formatting, errors, and express methods', () => {
  assert.equal(formatCardNumber('4242424242424242'), '4242 4242 4242 4242');
  assert.equal(formatCardNumber('4242-abcd-1111'), '4242 1111');
  assert.equal(formatExpiry('0828'), '08 / 28');
  assert.equal(formatExpiry('12'), '12');

  const invalidCard = validateCheckoutPayment({
    method: 'card',
    cardholder: '',
    cardNumber: '4242',
    expiry: '15 / 20',
    cvc: '1',
    zip: '9',
  });
  assert.equal(hasValidationErrors(invalidCard), true);
  assert.ok(invalidCard.cardholder);
  assert.ok(invalidCard.cardNumber);
  assert.ok(invalidCard.expiry);
  assert.ok(invalidCard.cvc);
  assert.ok(invalidCard.zip);

  const validCard = validateCheckoutPayment({
    method: 'card',
    cardholder: 'Maya Lin',
    cardNumber: '4242 4242 4242 4242',
    expiry: '08 / 28',
    cvc: '424',
    zip: '92104',
  });
  assert.equal(hasValidationErrors(validCard), false);

  const expressApplePay = validateCheckoutPayment({
    method: 'apple-pay',
    cardholder: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    zip: '',
  });
  assert.equal(hasValidationErrors(expressApplePay), false);
});

test('mediaProtection blocks save/inspect/print shortcuts while preserving editable fields', () => {
  assert.equal(shouldBlockMediaShortcut({ key: 's', ctrlKey: true, metaKey: false, shiftKey: false }), true);
  assert.equal(shouldBlockMediaShortcut({ key: 'u', ctrlKey: false, metaKey: true, shiftKey: false }), true);
  assert.equal(shouldBlockMediaShortcut({ key: 'F12', ctrlKey: false, metaKey: false, shiftKey: false }), true);
  assert.equal(shouldBlockMediaShortcut({ key: 'PrintScreen', ctrlKey: false, metaKey: false, shiftKey: false }), true);
  assert.equal(shouldBlockMediaShortcut({ key: 'I', ctrlKey: true, metaKey: false, shiftKey: true }), true);
  assert.equal(shouldBlockMediaShortcut({ key: 'a', ctrlKey: false, metaKey: false, shiftKey: false }), false);

  assert.equal(isEditableElement({ tagName: 'INPUT' } as unknown as EventTarget), true);
  assert.equal(isEditableElement({ tagName: 'TEXTAREA' } as unknown as EventTarget), true);
  assert.equal(isEditableElement({ tagName: 'IMG' } as unknown as EventTarget), false);
});

test('tattoo studio catalog integrity: 8 real projects, 2 booth photos, 5 lookbook editorials, 5 styles, 4 resident artists', () => {
  assert.equal(PROJECTS.length, 8);
  assert.equal(STUDIO_BOOTH_PHOTOS.length, 2);
  assert.equal(EDITORIAL_LOOKBOOK.length, 5);
  assert.equal(HOME_SERVICES.length, 4);
  assert.equal(AGENCY_SERVICES.length, 5);
  assert.equal(TEAM_MEMBERS.length, 4);

  const ids = new Set<string>();
  for (const project of PROJECTS) {
    assert.ok(!ids.has(project.id), `Duplicate project id ${project.id}`);
    ids.add(project.id);
    assert.ok(
      project.image.startsWith('/assets/aistudio/'),
      `Expected real uploaded tattoo photo for project ${project.id}, got ${project.image}`
    );
    if (project.galleryImages) {
      for (const extra of project.galleryImages) {
        assert.ok(extra.startsWith('/assets/aistudio/'));
      }
    }
    assert.ok(project.details.length >= 3, `Expected at least 3 details for project ${project.id}`);
    assert.ok(project.artist.length > 0);
    assert.ok(project.placement.length > 0);
  }

  for (const frame of EDITORIAL_LOOKBOOK) {
    assert.ok(frame.image.startsWith('/assets/aistudio/'));
    assert.ok(frame.title.length > 0);
  }

  for (const booth of STUDIO_BOOTH_PHOTOS) {
    assert.ok(booth.image.startsWith('/assets/aistudio/'));
  }
});
