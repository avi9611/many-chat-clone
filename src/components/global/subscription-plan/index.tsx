type Props = {
    type: 'FREE' | 'PRO'
    children: React.ReactNode 
}

export const SubscriptionPlan = ({ type, children }: Props) => {
    return (
        <div>
            <h2>Subscription Plan: {type}</h2>
            <div>{children}</div>
        </div>
    );
}
