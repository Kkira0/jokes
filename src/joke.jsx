// JokeFetcher.jsx
import React, { useState } from 'react';

const JokeFetcher = () => {
  const [joke, setJoke] = useState(null);

  const fetchJoke = () => {
    fetch('https://v2.jokeapi.dev/joke/Any?type=twopart')
      .then(res => res.json())
      .then(data => setJoke(data));
  };

  return (
    <div>
      <button onClick={fetchJoke}>Get Joke</button>
      {joke && (
        <div>
          <p>{joke.setup ? joke.setup : joke.joke}</p>
          {joke.setup && <p>{joke.delivery}</p>}
        </div>
      )}
    </div>
  );
};

export default JokeFetcher;
