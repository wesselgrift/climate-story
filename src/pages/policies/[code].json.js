// One small file per country with its policies in force. The map page loads it on request.
import policies from '../../data/policies.json';

export const getStaticPaths = () => Object.keys(policies).map((code) => ({ params: { code } }));

export const GET = ({ params }) => new Response(JSON.stringify(policies[params.code]));
