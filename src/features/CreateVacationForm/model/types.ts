export interface VacantionCreateRequest {
    title:string;
    description:string;
    salary:number;
    deadline:string;
    type:"VACANCY"|"INTERNSHIP"|"EVENT"|"MENTORSHIP";
    workFormat:"HYBRID"|"OFFICE"|"REMOTE";
    city:string;
    exactAddress:string;
    latitude:number;
    longitude:number;
    imageUrl?: string; 
}
export interface Vacation extends VacantionCreateRequest{
    id:number;
    status: 'OPEN' | 'ARCHIVED' | 'DELETED';
  publishedAt: string;
  isFavorite?: boolean;
}