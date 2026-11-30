// A verified subset for repeatable test fixtures, not the full national directory.
export const vietnamLocations = [
 {province:"Thành phố Hồ Chí Minh",ward:"Phường Bình Tiên"},
 {province:"Thành phố Đà Nẵng",ward:"Phường Hải Châu"},
 {province:"Thành phố Đà Nẵng",ward:"Phường Hòa Cường"},
 {province:"Thành phố Cần Thơ",ward:"Phường Ninh Kiều"},
 {province:"Thành phố Hà Nội",ward:"Phường Cầu Giấy"}
] as const;
export const fixtureEthnicities=["Kinh","Tày","Thái","Hoa","Khmer","Mường","Nùng","Dao","Chăm","Ê Đê"] as const;
export function demographicFixture(index:number){
 const current=vietnamLocations[index%vietnamLocations.length];
 const origin=vietnamLocations[(index+2)%vietnamLocations.length];
 return {country:"Việt Nam",province:current.province,ward:current.ward,address:`${current.ward}, ${current.province}`,hometown:`${origin.ward}, ${origin.province}`,birthplace:origin.province,birthRegistrationPlace:`${origin.ward}, ${origin.province}`,ethnicity:index%4===0?fixtureEthnicities[1+Math.floor(index/4)%(fixtureEthnicities.length-1)]:"Kinh"};
}
