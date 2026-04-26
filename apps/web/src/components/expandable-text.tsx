'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// Simple expandable text component for long product descriptions
export function ExpandableText({ content }: { content: string }) {
    const [isExpanded, setIsExpanded] = useState(false)
    const MAX_LENGTH = 350
    const shouldTruncate = content.length > MAX_LENGTH

    if (!shouldTruncate) {
        return (
            <div className="text-[14px] text-text-muted leading-relaxed whitespace-pre-wrap break-words">
                {content}
            </div>
        )
    }

    const displayText = isExpanded ? content : content.slice(0, MAX_LENGTH) + '...'

    return (
        <div className="flex flex-col gap-2">
            <div className="text-[14px] text-text-muted leading-relaxed whitespace-pre-wrap break-words transition-all">
                {displayText}
            </div>
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover transition-colors w-fit mt-1"
            >
                {isExpanded ? (
                    <>Ocultar <ChevronUp className="w-4 h-4" /></>
                ) : (
                    <>Ver mais <ChevronDown className="w-4 h-4" /></>
                )}
            </button>
        </div>
    )
}
