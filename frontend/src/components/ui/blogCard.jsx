import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/cardC";

export function BlogCard(props) {
    return (
        <Card className="w-300 mb-2 h-90 bg-cover items-center justify-end bg-center bg-[url('img1Blog.jpg')] max-w-sm z-100 bg-white">
            {/* <img src={props.nameImg} className="w-300 h-90" alt="img fleur" /> */}
            <div className="w-[90%] h-[33%] flex flex-col space-y-2 bg-white  p-4">

            <CardHeader className={""}>
                <CardDescription>{props.desc} </CardDescription>

            </CardHeader>
            <CardContent className="relative ">
  <CardTitle className="text-[var(--ring)] underline decoration-current"> {/* Tailwind for text color */}
    {props.title}
  </CardTitle>
</CardContent>
            </div>
            {/* <CardFooter className="flex-col gap-2"></CardFooter> */}
        </Card>
    );
}
