// Mintlify serves .csv files from the repository only on Enterprise plans, so the
// import templates live here and download from the page as data URLs. Mintlify
// does not keep a snippet's unexported names in scope for its exports, so the
// templates sit inside the component.
// Downloads use CRLF line endings, as RFC 4180 asks.

export const ImportTemplateDownload = ({ template, children }) => {
  const templates = {
    sov: {
      filename: "trurisk-sov-import-template.csv",
      csv: `Company Name,Company Description,Company Sector,Company SIC Code,Account Number,Company Address 1,Company Address 2,Company City,Company State/Province,Company Country,Company Postcode,Company GPS Coordinates,Company Currency,Business Unit Name,Business Unit Description,Site Name,Site Description,Site Address 1,Site Address 2,Site City,Site State/Province,Site Country,Site Postcode,Site SIC Code,Site GPS Coordinates,Total Insured Value,Currency
Frontier Plains Protein,Large-scale beef and pork processor supplying national retail and foodservice customers.,Meat Processing,2011,FPP67210,100 Prairie Exchange,Suite 500,Kansas City,Missouri,United States,64108,"39.09970, -94.57860",USD,Processing,All sites to do with processing activities,Primary Slaughter & Processing Plant,"This facility humanely receives and slaughters livestock, then chills, inspects, and processes carcasses into safe, high-quality primals ready for downstream cutting and packaging. It serves as the central intake and conversion hub that drives the rest of the farm’s value‑added meat operations.",1400 Packinghouse Road,,Dodge City,Kansas,United States,67801,2011,"37.75280, -100.01710",7800000,USD
Frontier Plains Protein,Large-scale beef and pork processor supplying national retail and foodservice customers.,Meat Processing,2011,FPP67210,100 Prairie Exchange,Suite 500,Kansas City,Missouri,United States,64108,"39.09970, -94.57860",USD,Processing,All sites to do with processing activities,Fabrication & Cut Floor Facility,"This facility breaks primals into boxed and case-ready cuts, using precise trimming, deboning, and portioning to meet customer specifications and maximize carcass yield. It links upstream slaughter operations with retail, foodservice, and further-processing demand.",325 Butcher Block Drive,Building B,Liberal,Kansas,United States,67901,5147,"37.04310, -100.92100",5200000,USD
Frontier Plains Protein,Large-scale beef and pork processor supplying national retail and foodservice customers.,Meat Processing,2011,FPP67210,100 Prairie Exchange,Suite 500,Kansas City,Missouri,United States,64108,"39.09970, -94.57860",USD,Processing,All sites to do with processing activities,Further Processing & Cooked Meats Plant,"This plant transforms raw cuts into marinated, formed, cured, smoked, and fully cooked meat products such as sliced deli items, sausages, and ready-to-heat meals. It adds shelf life, convenience, and brand differentiation while maintaining strict food safety controls.",210 Smokehouse Trail,,Wichita,Kansas,United States,67219,2013,"37.75280, -97.31730",3900000,USD
Frontier Plains Protein,Large-scale beef and pork processor supplying national retail and foodservice customers.,Meat Processing,2011,FPP67210,100 Prairie Exchange,Suite 500,Kansas City,Missouri,United States,64108,"39.09970, -94.57860",USD,Logistics,"Sites for distribution, logistics, and back office",Cold Storage & Distribution Center,"This center provides temperature-controlled storage for raw, processed, and finished products, ensuring product integrity and regulatory compliance from pack-out to dispatch. It consolidates inventory, manages order picking, and coordinates outbound logistics to customers and regional hubs.",60 Chilled Freight Parkway,,Omaha,Nebraska,United States,68110,4222,"41.30100, -95.96300",2600000,USD
`,
    },
    sites: {
      filename: "trurisk-sites-import-template.csv",
      csv: `Business Unit Name,Business Unit Description,Site Name,Site Description,Site Address 1,Site Address 2,Site City,Site State/Province,Site Country,Site Postcode,Site SIC Code,Site GPS Coordinates,Total Insured Value,Currency
Processing,All sites to do with processing activities,Primary Slaughter & Processing Plant,"This facility humanely receives and slaughters livestock, then chills, inspects, and processes carcasses into safe, high-quality primals ready for downstream cutting and packaging. It serves as the central intake and conversion hub that drives the rest of the farm’s value‑added meat operations.",1400 Packinghouse Road,,Dodge City,Kansas,United States,67801,2011,"37.75280, -100.01710",7800000,USD
Processing,All sites to do with processing activities,Fabrication & Cut Floor Facility,"This facility breaks primals into boxed and case-ready cuts, using precise trimming, deboning, and portioning to meet customer specifications and maximize carcass yield. It links upstream slaughter operations with retail, foodservice, and further-processing demand.",325 Butcher Block Drive,Building B,Liberal,Kansas,United States,67901,5147,"37.04310, -100.92100",5200000,USD
Processing,All sites to do with processing activities,Further Processing & Cooked Meats Plant,"This plant transforms raw cuts into marinated, formed, cured, smoked, and fully cooked meat products such as sliced deli items, sausages, and ready-to-heat meals. It adds shelf life, convenience, and brand differentiation while maintaining strict food safety controls.",210 Smokehouse Trail,,Wichita,Kansas,United States,67219,2013,"37.75280, -97.31730",3900000,USD
Logistics,"Sites for distribution, logistics, and back office",Cold Storage & Distribution Center,"This center provides temperature-controlled storage for raw, processed, and finished products, ensuring product integrity and regulatory compliance from pack-out to dispatch. It consolidates inventory, manages order picking, and coordinates outbound logistics to customers and regional hubs.",60 Chilled Freight Parkway,,Omaha,Nebraska,United States,68110,4222,"41.30100, -95.96300",2600000,USD
`,
    },
  };
  const { filename, csv } = templates[template];
  const href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv.replace(/\n/g, "\r\n"))}`;
  return (
    <a href={href} download={filename} className="not-prose block no-underline">
      {children}
    </a>
  );
};
