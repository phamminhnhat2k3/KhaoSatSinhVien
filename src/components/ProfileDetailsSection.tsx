import type { DetailField } from "@/modules/profile/details";
import { displayProfileValue } from "@/modules/profile/details";
export function ProfileDetailsSection({title,fields,values}:{title:string;fields:readonly DetailField[];values:Record<string,string>}){
 return <section className="card full-profile-section"><h2>{title}</h2><dl>{fields.map(f=><div key={f.key}><dt>{f.label}</dt><dd>{displayProfileValue(f.key,values[f.key])}</dd></div>)}</dl></section>;
}
