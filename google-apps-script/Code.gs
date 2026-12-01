/**
 * OrcaLabs portfolio — contact form endpoint.
 *
 * Deployed as a web app, this appends one row per submission to the
 * "Responses" tab of the spreadsheet it is bound to:
 *   Timestamp | Name | Email | Message
 *
 * Setup and deployment steps: docs/contact-form-google-sheets.md
 */

var SHEET_NAME = 'Responses';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Message'];

// Where new-submission alerts are sent. Change this to any address you like.
var NOTIFY_EMAIL = 'wawerunjamumoh@gmail.com';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Missing request body.');
    }

    var data = JSON.parse(e.postData.contents);
    var name = clean_(data.name, 120);
    var email = clean_(data.email, 200);
    var message = clean_(data.message, 5000);

    if (!name || !email || !message) {
      throw new Error('Name, email and message are required.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('That email address does not look right.');
    }

    getSheet_().appendRow([new Date(), name, email, message]);
    notify_(name, email, message);

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'orca-labs-contact' });
}

function notify_(name, email, message) {
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: 'New OrcaLabs enquiry from ' + name,
      body: [
        'Name: ' + name,
        'Email: ' + email,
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
