import OPENAI from "openai";
import { OPEN_API_KEY } from "./constants";
const openai = new OPENAI({
    apiKey:OPEN_API_KEY,dangerouslyAllowBrowser:true
});
export default openai;