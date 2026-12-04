function doPost(e) {
  const body = e && e.postData && e.postData.contents;
  if (typeof body !== 'string' || body.length > 48 * 1024) {
    return inquiryResponse_('invalid_request');
  }

  let request;
  try {
    request = JSON.parse(body);
  } catch (error) {
    return inquiryResponse_('invalid_request');
  }

  try {
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty('APPS_SCRIPT_SHARED_SECRET');
    if (!secret || secret.length < 32) return inquiryResponse_('configuration_error');
    if (!request || !matchesInquirySecret_(secret, request.secret)) {
      return inquiryResponse_('unauthorized');
    }

    const inquiry = request.inquiry;
    if (!isValidInquiry_(inquiry)) return inquiryResponse_('invalid_inquiry');

    const spreadsheetId = properties.getProperty('INQUIRY_SPREADSHEET_ID');
    const tabName = properties.getProperty('INQUIRY_TAB_NAME');
    if (!spreadsheetId || !tabName) return inquiryResponse_('configuration_error');

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return inquiryResponse_('busy');
    try {
      const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(tabName);
      if (!sheet) return inquiryResponse_('configuration_error');
      const lastRow = sheet.getLastRow();
      if (lastRow < 1) return inquiryResponse_('configuration_error');
      if (lastRow > 1) {
        const existing = sheet.getRange(2, 2, lastRow - 1, 1)
          .createTextFinder(inquiry.submissionId)
          .matchEntireCell(true)
          .matchCase(true)
          .findNext();
        if (existing) return inquiryResponse_('saved', inquiry.submissionId);
      }

      const fields = [inquiry.name, inquiry.email, inquiry.organization, inquiry.service, inquiry.message];
      // The text prefix preserves leading zeros and stops Sheets from evaluating form input as formulas.
      sheet.appendRow([new Date().toISOString(), inquiry.submissionId]
        .concat(fields.map((value) => value === '' ? '' : "'" + value)));
      SpreadsheetApp.flush();
      return inquiryResponse_('saved', inquiry.submissionId);
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    return inquiryResponse_('write_unconfirmed');
  }
}

function isValidInquiry_(inquiry) {
  if (!inquiry || typeof inquiry.submissionId !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(inquiry.submissionId)) {
    return false;
  }
  const limits = { name: 200, email: 254, organization: 300, service: 300, message: 5000 };
  return Object.keys(limits).every((field) =>
    typeof inquiry[field] === 'string' && inquiry[field].length <= limits[field]) &&
    Boolean(inquiry.name.trim() && inquiry.service.trim() && inquiry.message.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email);
}

function matchesInquirySecret_(expected, provided) {
  if (typeof provided !== 'string' || provided.length !== expected.length) return false;
  const expectedDigest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, expected);
  const providedDigest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, provided);
  let difference = 0;
  for (let index = 0; index < expectedDigest.length; index++) {
    difference |= expectedDigest[index] ^ providedDigest[index];
  }
  return difference === 0;
}

function inquiryResponse_(status, submissionId) {
  const response = submissionId ? { status, submissionId } : { status };
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}
