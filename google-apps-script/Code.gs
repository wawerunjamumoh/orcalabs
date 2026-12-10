/**
 * OrcaLabs website — contact form endpoint.
 *
 * Deployed as a web app, this appends one row per submission to the
 * "Responses" tab of the spreadsheet it is bound to:
 *   Timestamp | Name | Email | Message | Service | Budget | Timeline |
 *   Organisation | Phone
 *
 * New columns are appended at the end so rows written by older deployments
 * keep their original meaning. The "Timeline" column is retained for those
 * older rows and left empty on new ones.
 *
 * Setup and deployment steps: docs/contact-form-google-sheets.md
 */

var SHEET_NAME = 'Responses';
var HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Message',
  'Service',
  'Budget',
  'Timeline',
  'Organisation',
  'Phone',
];

// Where new-submission alerts are sent. Change this to any address you like.
var NOTIFY_EMAIL = 'wawerunjamumoh@gmail.com';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Missing request body.');
    }

    var data = JSON.parse(e.postData.contents);

    // Honeypot: the field is hidden in the form, so a filled value means a bot.
    // Answer as if it worked and throw the submission away.
    if (clean_(data.website, 200)) {
      return json_({ ok: true });
    }

    var name = clean_(data.name, 120);
    var organisation = clean_(data.organisation, 160);
    var email = clean_(data.email, 200);
    var phone = clean_(data.phone, 40);
    var solution = clean_(data.solution, 60);
    var budget = clean_(data.budget, 60);
    var message = clean_(data.message, 5000);

    if (!name || !email || !message) {
      throw new Error('Name, email and message are required.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('That email address does not look right.');
    }

    getSheet_().appendRow([
      new Date(),
      name,
      email,
      message,
      solution,
      budget,
      '',
      organisation,
      phone,
    ]);
    notify_(name, organisation, email, phone, message, solution, budget);

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'orca-labs-contact' });
}

function notify_(name, organisation, email, phone, message, solution, budget) {
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: 'New OrcaLabs enquiry from ' + name + (solution ? ' — ' + solution : ''),
      body: [
        'Name: ' + name,
        'Organisation: ' + (organisation || 'not given'),
        'Email: ' + email,
        'Phone: ' + (phone || 'not given'),
        'Needs: ' + (solution || 'not given'),
        'Budget: ' + (budget || 'not given'),
        '',
        message,
        '',
        'Sent from the OrcaLabs contact form.',
      ].join('\n'),
    });
  } catch (error) {
    // The row is already saved; a mail failure must not reject the submission.
    console.error('Contact notification email failed: ' + error);
  }
}

function getSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  } else {
    // Extend the header row in place so older rows keep their columns.
    var width = Math.max(sheet.getLastColumn(), HEADERS.length);
    var current = sheet.getRange(1, 1, 1, width).getValues()[0];
    if (current.slice(0, HEADERS.length).join('|') !== HEADERS.join('|')) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }
  }

  return sheet;
}

function clean_(value, maxLength) {
  return String(value == null ? '' : value)
    .trim()
    .slice(0, maxLength);
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
