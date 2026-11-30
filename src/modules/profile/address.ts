export function streetAddress(details:Record<string,string>){
 let street=(details.address??"").trim();
 const aliases=[details.province,details.province?.replace(/^Thành phố /,"TP. ")].filter(Boolean);
 for(const province of aliases){if(street===province)street="";else if(street.endsWith(`, ${province}`))street=street.slice(0,-province.length-2).trim();}
 if(details.ward&&street===details.ward)street="";else if(details.ward&&street.endsWith(`, ${details.ward}`))street=street.slice(0,-details.ward.length-2).trim();
 return street;
}
export function fullAddress(details:Record<string,string>){return [streetAddress(details),details.ward,details.province].filter(Boolean).join(", ");}
