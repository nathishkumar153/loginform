const handleSubmit = async (e) => {
  e.preventDefault();

  const url = isLogin ? 'http://localhost:5000/login' : 'http://localhost:5000/register';
  const payload = isLogin ? { username, password } : { username, email, password };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      console.log(isLogin ? 'Logged in' : 'Registered:', data);
    
      if (isLogin) {
        localStorage.setItem('authToken', data.token);
      }
    } else {
      alert(data.message); 
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Something went wrong');
  }
};
