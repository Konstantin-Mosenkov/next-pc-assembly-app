'use client'

import {Component} from "@/lib/types";
import {saveBuildAction, SaveBuildFromState} from "@/app/dashboard/actions";
import {useRouter} from "next/navigation";
import {useActionState, useEffect, useMemo, useRef} from "react";
import {
    Dialog,
    DialogContent, DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";
import {useFormStatus} from "react-dom";
import {toast} from "sonner";


type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    selectedByCategory: Record<string, Component | null>;
    defaultName?: string;
    redirectPath?: string;
}

const initialState: SaveBuildFromState = { status: 'idle', message: '' }

export function SaveBuildDialog ({open, onOpenChange, selectedByCategory, defaultName, redirectPath}: Props) {
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);
    const { pending } = useFormStatus();
    const [state, formAction] = useActionState(saveBuildAction, initialState);
    useEffect(() => {
        if(state.status === 'success') {
            toast.success('The assembly is saved successfully.');
            formRef.current?.reset();

            onOpenChange(false);

            if(redirectPath) {
                router.push(redirectPath);
            } else {
                router.refresh()
            }
        }
    }, [onOpenChange, redirectPath, router, state.status]);


    const componentIds = useMemo(() => Object
            .values(selectedByCategory)
            .filter((component): component is Component => component !== null)
            .map((component) => component.id)
        , [selectedByCategory])

    const handleOpenChange= (nextOpen: boolean) => {
        if(!nextOpen) {
            formRef.current?.reset();
        } else {
            onOpenChange(nextOpen);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Save Assembly</DialogTitle>
                    <DialogDescription>
                        Enter the assembly name
                    </DialogDescription>
                </DialogHeader>
                <form ref={formRef} action={formAction} className="space-y-4">
                    <input
                        className="w-full"
                        name="name"
                        placeholder="Enter name assembly"
                        defaultValue={defaultName}
                        required
                    />
                    <input type="hidden" name="componentIds" value={componentIds.join(',')} />
                    <Button type="submit" disabled={pending || componentIds.length === 0}>
                        {pending ? 'Save...' : 'Save assembly'}
                    </Button>

                    {/*{state.status === 'error' && (*/}
                    {/*    <p className="text-red-500">{state.error}</p>*/}
                    {/*)}*/}
                </form>
            </DialogContent>
        </Dialog>
    )
}