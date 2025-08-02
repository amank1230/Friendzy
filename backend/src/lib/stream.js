import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = '5x7cdd8bq8q4';
const apiSecret = 'k778akhun6jf5ngh37zmpv3f5ebgdpzz5xjphxucsmnf6h5mhr4wkjj4mh7vymzn';

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
};

export const generateStreamToken = (userId) => {
  try {
    // ensure userId is a string
    const userIdStr = userId.toString();
    return streamClient.createToken(userIdStr);
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};