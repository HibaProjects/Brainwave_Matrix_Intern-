import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/cardC";

export function CardDemo(props) {
    return (
        <Card className="w-full mb-4 max-w-sm z-100 bg-white">
            <img src={props.nameImg} className="w-300 h-90" alt="img fleur" />
            <CardHeader>
                <CardTitle style={{ color: "var(--ring)" }}>
                    {props.title}
                </CardTitle>
                <CardAction></CardAction>
            </CardHeader>
            <CardContent>
                <CardDescription>{props.desc} </CardDescription>
                <div className="flex flex-col gap-6">
                    <div className="grid gap-2"></div>
                    <div className="grid gap-2">
                        <div className="flex items-center">
                            <p style={{ color: "var(--primary)" }}>
                                {props.price}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
            {/* <CardFooter className="flex-col gap-2"></CardFooter> */}
        </Card>
    );
}
