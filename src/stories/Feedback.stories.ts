import { FeedbackDialog } from "../index";
export default { title: "Game/Feedback", component: FeedbackDialog };
export const Polish = { args: { pl: true, send: async () => true } };
export const Retry = { args: { pl: false, send: async () => false } };
