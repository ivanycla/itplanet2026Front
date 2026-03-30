export interface empoleyerInfoProfile {
    id:number,
    companyName:string,
    inn:string,
    description:string,
    industry:string,
    website:string,
    verificationStatus:"PENDING" | "VERIFIED" | "REJECTED",
    logoUrl:string
}