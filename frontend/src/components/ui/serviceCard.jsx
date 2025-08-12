import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/cardService";

export function ServiceCard(props) {
    return (
        <Card  className="w-60  mb-4 max-w-sm z-100 bg-white">
            <CardHeader>
            <img src={props.nameImg} className="w-[90] h-30" alt="img fleur" />
            </CardHeader>
            <CardContent className="">
                <CardDescription className={"text-center"}>{props.desc} </CardDescription>
            </CardContent>
            {/* <CardFooter className="flex-col gap-2"></CardFooter> */}
        </Card>
    );
}
