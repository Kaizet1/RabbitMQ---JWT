const xml2js = require('xml2js');
const js2xmlparser = require('js2xmlparser');

// 1. Định nghĩa giao diện yêu cầu (Target)
class JSONService {
  requestJSONData() {
    throw new Error('requestJSONData method must be implemented');
  }
}

// 2. Định nghĩa hệ thống sử dụng XML (Adaptee)
class XMLService {
  requestXMLData() {
    const xmlData = `
      <person>
        <name>John</name>
        <age>30</age>
        <city>New York</city>
      </person>
    `;
    return xmlData;
  }
}

// 3. Định nghĩa Adapter
class Adapter extends JSONService {
  constructor(xmlService) {
    super();
    this.xmlService = xmlService;
  }

  // Chuyển đổi XML sang JSON và trả về
  requestJSONData() {
    const xmlData = this.xmlService.requestXMLData();
    return this.convertXMLToJSON(xmlData);
  }

  // Chuyển đổi XML sang JSON
  convertXMLToJSON(xmlData) {
    let jsonResult;
    xml2js.parseString(xmlData, (err, result) => {
      if (err) {
        console.error('Error parsing XML:', err);
      } else {
        jsonResult = result;
      }
    });
    return jsonResult;
  }

  // Chuyển đổi JSON sang XML
  convertJSONToXML(jsonData) {
    return js2xmlparser.parse("person", jsonData);  // Chuyển JSON sang XML
  }
}

// 4. Sử dụng Adapter trong hệ thống

const xmlService = new XMLService(); // Hệ thống cũ sử dụng XML
const adapter = new Adapter(xmlService); // Adapter để chuyển đổi dữ liệu

// Lấy dữ liệu JSON từ XML thông qua Adapter
const jsonData = adapter.requestJSONData();
console.log('Converted JSON Data:', JSON.stringify(jsonData, null, 2));

// Chuyển đổi JSON lại thành XML (tùy chọn)
const jsonToXmlData = adapter.convertJSONToXML(jsonData);
console.log('Converted XML Data:', jsonToXmlData);
