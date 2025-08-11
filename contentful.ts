import { createClient, ContentfulClientApi } from "contentful";

const client: ContentfulClientApi<any> = createClient({

    space:'i1nms3ekkpdm',
    accessToken:'7sAqiqO7nBS41eq8w03_rdXw3ZJw-tUQ6UdEhrGBMRs'
});

export default client;
