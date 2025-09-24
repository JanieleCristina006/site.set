import { useRouter } from "next/router"

export default function Post(){
    const router = useRouter();
    const segments = router.query.slug as string[];
    console.log(segments)

    return(
        <div>
            <h2>Post: {segments?.join('-')}</h2>
        </div>
    )
}