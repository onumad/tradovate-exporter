const API_URLS = {
    demo: 'https://demo.tradovateapi.com/v1',
    live: 'https://live.tradovateapi.com/v1'
};

const form = document.getElementById('loginForm') as HTMLFormElement;
const loginBtn = document.getElementById('loginBtn') as HTMLButtonElement;
const messageDiv = document.getElementById('message') as HTMLDivElement;

function showMessage(text: string, type: 'error' | 'success' | 'info') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

function hideMessage() {
    messageDiv.style.display = 'none';
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();
    
    const environment = (document.getElementById('environment') as HTMLSelectElement).value;
    const username = (document.getElementById('username') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;
    const accountName = (document.getElementById('accountName') as HTMLInputElement).value || 'Account';
    
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    
    try {
        const apiUrl = API_URLS[environment as keyof typeof API_URLS];
        
        // Authenticate with Tradovate
        const authResponse = await fetch(`${apiUrl}/auth/accesstokenrequest`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: username,
                password: password,
                appId: 'TradovateExporter',
                appVersion: '1.0'
            })
        });
        
        if (!authResponse.ok) {
            const error = await authResponse.json();
            throw new Error(error.errorText || 'Authentication failed');
        }
        
        const authData = await authResponse.json();
        
        // Store session data
        sessionStorage.setItem('tradovate_token', authData.accessToken);
        sessionStorage.setItem('tradovate_environment', environment);
        sessionStorage.setItem('tradovate_account_name', accountName);
        
        showMessage('✓ Successfully logged in!', 'success');
        
        // TODO: Redirect to export page
        setTimeout(() => {
            showMessage('Export page coming soon! Token stored in session.', 'info');
        }, 1500);
        
    } catch (error) {
        showMessage(`Error: ${(error as Error).message}`, 'error');
        loginBtn.disabled = false;
        loginBtn.textContent = 'Log In to Tradovate';
    }
});
