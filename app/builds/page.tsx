import {auth} from "@/auth";
import {redirect} from "next/navigation";
import {getMyBuilds} from "@/lib/builds";
import {BuildsCard} from "@/app/builds/components/builds-card";
import {DeleteBuildButton} from "@/app/builds/components/delete-build-button";
import {deleteBuildAction, setBuildPublicAction} from "@/app/builds/actions";
import {Button} from "@/components/ui/button";
import {Share2} from "lucide-react";
import {TypographyH1} from "@/components/ui/typography-h1";

export default async function MyBuilds() {
    const session = await auth();

    if (!session?.user.id) {
        redirect('/login');
    }

    const buids = await getMyBuilds(session.user.id);

    return (
        <div className="py-6">
            <TypographyH1>
                My assemblies
            </TypographyH1>
            <br/>
            <div className="grid gap-4 lg:grid-cols-3">
                {
                    buids.length > 0 ? (
                        buids.map(b => (
                            <BuildsCard
                                key={b.id}
                                build={b}
                            >
                                <DeleteBuildButton buildId={b.id} deleteAction={deleteBuildAction}/>
                                <form action={setBuildPublicAction} className="contents">
                                    <input type="hidden" name="buildId" value={b.id} />
                                    <input type="hidden" name="isPublic" value={b.isPublic ? "false" : "true"} />
                                    <Button
                                        type="submit"
                                        variant={`${b.isPublic ? 'default' : 'ghost'}`}
                                    >
                                        <Share2 className={`h-4 w-4 mr-1 ${b.isPublic ? "fill-background" : ""}`}/>
                                    </Button>
                                </form>
                            </BuildsCard>
                        ))
                    ) : (
                        <p className="text-muted-foreground">
                            There are no saved assemblies yet
                        </p>
                    )
                }
            </div>
        </div>
    )
}