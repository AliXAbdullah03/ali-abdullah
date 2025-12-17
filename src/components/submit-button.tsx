'use client';

import { useFormStatus } from 'react-dom';
import { Button } from './ui/button';

interface SubmitButtonProps {
    buttonText?: string;
    pendingText?: string;
}

export function SubmitButton({ buttonText = "Submit", pendingText = "Submitting..." }: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" disabled={pending}>
            {pending ? pendingText : buttonText}
        </Button>
    );
}
