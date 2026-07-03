// Random Joke Generator using JokeAPI
// Fetches jokes from https://jokeapi.dev/

const fetchJoke = async () => {
  try {
    const response = await fetch('https://v2.jokeapi.dev/joke/Any');
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Handle two-part jokes
    if (data.type === 'twopart') {
      console.log('\n🎭 JOKE:');
      console.log(`Setup: ${data.setup}`);
      console.log(`Delivery: ${data.delivery}\n`);
    } 
    // Handle single-part jokes
    else if (data.type === 'single') {
      console.log('\n😂 JOKE:');
      console.log(`${data.joke}\n`);
    }
    
    return data;
  } catch (error) {
    console.error('Failed to fetch joke:', error.message);
  }
};

// Generate multiple jokes
const generateMultipleJokes = async (count = 3) => {
  console.log(`\n📚 Generating ${count} jokes...\n`);
  
  for (let i = 0; i < count; i++) {
    await fetchJoke();
    // Add a small delay between requests to avoid rate limiting
    if (i < count - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
};

// Export for use as a module
module.exports = { fetchJoke, generateMultipleJokes };

// If running directly, generate 1 random joke
if (require.main === module) {
  fetchJoke();
}
