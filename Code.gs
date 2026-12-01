const SPREADSHEET_ID = "1YP5_laeNSJd1dEjLPWz2DeIHVdrN__BnDIfI4Y-TvOc";

function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Wood Furniture | Production Plan Jan–Feb 2027");
}

function getWindowWisePlan() {
  return readPlanSheet_("Window wise");
}

function getPoWisePlan() {
  return readPlanSheet_("PO Wise plan");
}

function readPlanSheet_(sheetName) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    throw new Error('The "' + sheetName + '" tab was not found in the production spreadsheet.');
  }

  const values = sheet.getDataRange().getDisplayValues();
  if (!values.length || values[0].length < 2) {
    throw new Error('The "' + sheetName + '" tab does not contain a valid header row.');
  }

  const headers = values[0].map(function (header) {
    return String(header).trim();
  });
  if (headers.every(function (header) { return !header; })) {
    throw new Error('The "' + sheetName + '" tab has an empty header row.');
  }
  const namedHeaders = headers.filter(function (header) { return header !== ""; });
  if (new Set(namedHeaders).size !== namedHeaders.length) {
    throw new Error('The "' + sheetName + '" tab contains duplicate column headers.');
  }

  const records = values.slice(1).map(function (valuesRow) {
    const record = {};
    headers.forEach(function (header, index) {
      if (header) record[header] = String(valuesRow[index] || "").trim();
    });
    return record;
  }).filter(function (record) {
    return Object.keys(record).some(function (header) {
      return record[header] !== "";
    });
  });
  if (!records.length) {
    throw new Error('The "' + sheetName + '" tab has no production plan rows.');
  }
  return records;
}
