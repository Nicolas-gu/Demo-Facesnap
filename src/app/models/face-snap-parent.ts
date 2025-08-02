import { FaceSnap } from "../face-snap/face-snap";
import { SnapType } from "./snap-type.type";

export class FaceSnapParent {

    location?: string;

    title! : string;
    description! : string;
    createdAt!: Date;
    snaps! : number;
    imgUrl! : string;
    id: string;

    constructor(title : string, description : string,
                createdAt: Date, snaps : number, imgUrl : string) {
        this.title = title;
        this.description = description;
        this.createdAt = createdAt;
        this.snaps = snaps;
        this.imgUrl = imgUrl
        this.id = crypto.randomUUID().substring(0,8);
        console.log(this);
    }

    addSnap(): void {
        this.snaps++;
    }

    removeSnap(): void {
        this.snaps--;
    }

    setLocation(location:string):void{
        this.location = location;
    }

    withLocation(location:string): FaceSnapParent{
        this.setLocation(location);
        return this;
    }

    snap(snapType: SnapType){
        if (snapType === 'snap'){
            this.addSnap();
        }
        else if (snapType === 'unsnap'){
            this.removeSnap();
        }
    }
}