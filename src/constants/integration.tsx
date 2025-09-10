
type Props = {
    title: string;
    description: string;
    icon: string; // Using string to represent emoji
    strategy: 'INSTAGRAM' | 'CRM';
};

export const INTEGRATION_CARDS: Props[] = [
    {
        title: 'Connect Instagram',
        description: 'Easily connect your Instagram account to ManyChat and start engaging with your audience through automated messages and interactive content.',
        icon: '📸',
        strategy: 'INSTAGRAM',
    },
    {
       title: 'Connect Salesforce',
       description: 'Integrate Salesforce with ManyChat to streamline your customer relationship management and automate your marketing efforts.',
       icon: '🧑‍💼',
       strategy: 'CRM',
    }
]