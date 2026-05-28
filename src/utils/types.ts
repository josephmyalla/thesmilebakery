export interface snackProps {
    id:number;
    name:string;
    description:string;
    snackImage:string,
    price:string;
    popular: boolean,
}

export interface reviewsProps {
    
    id: number;
    text: string;
    author: string;
    rating:number;
    verified:boolean,
    category: string;
    
}