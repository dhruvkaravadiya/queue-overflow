"use client";

import Image from "next/image";
import React from "react";

interface VoteProps {
    type: string;
    itemId: string;
    userId: string;
    upvotes: number;
    downvotes: number;
    hasupVoted: boolean;
    hasdownVoted: boolean;
    hasSaved?: boolean;
}

export default function Votes({
    type,
    itemId,
    userId,
    upvotes,
    downvotes,
    hasupVoted,
    hasdownVoted,
    hasSaved,
}: VoteProps) {
    return (
        <div className="flex gap-5">
            <div className="flex-center gap-2.5">
                <div className="flex-center gap-1.5">
                    <Image
                        src={
                            hasupVoted
                                ? "/assets/icons/upvoted.svg"
                                : "/assets/icons/upvote.svg"
                        }
                        width={18}
                        height={18}
                        alt="upvote"
                        className="cursor-pointer"
                        onClick={() => {}}
                    />
                </div>
            </div>
        </div>
    );
}
