import fs from 'fs';
import path from 'path';

export class ParabankUtils {
    public readonly BASE_URL: string = "https://parabank.parasoft.com/";
    constructor() {
    }

    getTestData() {
        //Reading data from json file
        const loginData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/testData.json'), 'utf-8'));
        return loginData;
    }


}