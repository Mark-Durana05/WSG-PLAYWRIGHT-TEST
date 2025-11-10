

export async function LoginUrl(page){
    const BASE_URL = 'https://d28hbaebvkopun.cloudfront.net';
    const PROJECT_NAME = 'Test 1';
    await this.page.goto(`${BASE_URL}/auth/login`);
    await this.page.getByRole('button', { name: 'Select Project' }).click();
    await this.page.getByRole('option', { name: PROJECT_NAME }).click({ timeout: 60000 });
}