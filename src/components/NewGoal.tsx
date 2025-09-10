import { useRef, type FormEvent } from "react";

type NewGoalProps = {
    onAddGoal: ( goal: string, summary: string ) => void;
}

export default function NewGoal({onAddGoal} : NewGoalProps) {
    const goal = useRef<HTMLInputElement>(null);
    const summary = useRef<HTMLInputElement>(null);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // new FormData(event?.currentTarget);
        const enteredGoal = goal.current!.value;
        const enteredSummary = summary.current!.value;

        onAddGoal(enteredGoal, enteredSummary);
        e.currentTarget.reset();
    }

    return (
        <form onSubmit={handleSubmit}>
            <p>
                <label htmlFor="goal">Your goal</label>
                <input type="text" name="goal" id="goal" ref={goal} />
            </p>
            <p>
                <label htmlFor="summary">Your summary</label>
                <input type="text" name="summary" id="summary" ref={summary} />
            </p>
            <button type='submit'>Add goal</button>
        </form>
    )
}