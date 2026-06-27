import {auth} from "@/auth";
import {notFound} from "next/navigation";
import {getPublicBuild} from "@/lib/builds";
import {TypographyH1} from "@/components/ui/typography-h1";
import {BuildsCard} from "@/app/builds/components/builds-card";
import {toggleLikeAction} from "@/app/builds/actions";
import {Button} from "@/components/ui/button";
import {ThumbsUp} from "lucide-react";

export default async function ExplorePage() {
    const session = await auth();
    if (!session?.user.id) {
        notFound()
    }

    const builds = await getPublicBuild(session.user.id);

    return (
        <div className="py-6">
            <TypographyH1>Public assemblies</TypographyH1>
            <br/>
            {
                builds.length > 0 ? (
                    <div className="grid gap-4 lg:grid-cols-3">
                        {
                            builds.map(b => {
                                const isLiked = Array.isArray(b.likes) && b.likes.length > 0;

                                return (
                                    <BuildsCard
                                        key={b.id}
                                        build={b}
                                    >
                                        <div className="flex flex-wrap gap-2">
                                            <form action={toggleLikeAction} className="contents">
                                                <input type="hidden" name="buildId" value={b.id} />
                                                <Button
                                                    variant={isLiked ? 'outline' : 'secondary'}
                                                    type="submit"
                                                    size="sm"
                                                >
                                                    <ThumbsUp className={`h-4 w-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
                                                    {b._count.likes}
                                                </Button>
                                            </form>
                                        </div>
                                    </BuildsCard>
                                )
                            })
                        }
                    </div>
                    ) : (
                    <p className="text-muted-foreground">No public assemblies</p>
                )
            }
        </div>
    )
}