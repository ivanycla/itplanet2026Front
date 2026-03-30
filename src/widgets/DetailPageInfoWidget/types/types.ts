export interface DetailVacation {
    id:number;
    title:string;
    description:string;
    type:"INTERNSHIP"| "VACANCY"| "MENTORSHIP"| "EVENT";
    workFormat:"OFFICE"|" HYBRID"|" REMOTE" ;
    city:string;
    exactAddress:string;
    publishedAt:string;
    deadline:string;
    isFavorite:boolean;
    salary:number;
    status:"OPEN"| "ARCHIVED"|"DELETED";
    imageUrl:string;
    employerId:number;
    companyName:string;
    employerLogoUrl:string;
    companyDescription:string;
    website:string;
}


export interface Otklick{
    applicationId:number,
    opportunityId:number,
    opportunityTitle:string,
    companyName:string,
    seekerName:string,
    coverLetter:string,
    status:string,
    appliedAt:string,
    recommendations?: { from: string; message: string }[];
}