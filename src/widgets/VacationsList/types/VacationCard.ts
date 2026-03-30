export interface VacationCard {
    id:number,
    title:string,
    latitude:string,
    longitude:string,
    isFavorite:boolean,
    status:"OPEN"|"ARCHIVED"|"DELETED",
    type:"VACANCY"|"INTERNSHIP"|"EVENT"|"MENTORSHIP";
    workFormat:"HYBRID"|"OFFICE"|"REMOTE";
    city:string;
    exactAddress:string;
}