/* Run in the browser on #identity after document.fonts.ready. */
(() => {
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const card = document.querySelector('.identity-card');
  assert(card, 'Open the document page before checking typography');
  const value = document.querySelector('.identity-body .identity-fields > p:nth-child(5)');
  const name = document.querySelector('.identity-body .identity-fields > p:first-child');
  const number = document.querySelector('.identity-body .identity-fields > p:nth-child(3)');
  const label = value.querySelector('small');
  const style = element => getComputedStyle(element);
  assert(style(value).fontFamily.includes('Roboto'), 'Document values must use the bundled Roboto family');
  assert(document.fonts.check('400 14px Roboto') && document.fonts.check('700 21px Roboto'), 'Both local font weights must finish loading');
  assert(style(value).fontWeight === '400', 'Values should have the regular weight from the reference hierarchy');
  assert(style(name).fontWeight === '400', 'The name should not be artificially bold');
  assert(style(number).fontSize === '18px', 'The number must have its own larger type scale');
  assert(style(label).fontSize === '9.5px', 'Field labels must use the intended caption scale');
  const marks = [...document.querySelectorAll('.document-demo-mark')];
  assert(marks.length === 4, 'Every document page needs the demo mark');
  for (const mark of marks) {
    assert(mark.textContent === 'DEMONSTRAÇÃO — SEM VALIDADE', 'The complete demo notice must remain in the DOM');
    assert(style(mark).display !== 'none' && style(mark).visibility === 'visible' && Number(style(mark).opacity) > 0, 'Demo marks cannot be hidden');
    assert(style(mark).pointerEvents === 'none', 'The notice must not block document controls');
  }
  for (const field of document.querySelectorAll('.identity-body .identity-fields p')) {
    assert(field.scrollWidth <= field.clientWidth + 1, 'A document field overflows its column');
  }
  assert(document.documentElement.scrollWidth <= innerWidth + 1, 'The page must not overflow horizontally');
  return { viewport: { width: innerWidth, height: innerHeight }, marks: marks.length, family: style(value).fontFamily, valueSize: style(value).fontSize, valueWeight: style(value).fontWeight, nameSize: style(name).fontSize, numberSize: style(number).fontSize, labelSize: style(label).fontSize };
})();
