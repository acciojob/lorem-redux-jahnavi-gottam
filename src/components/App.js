import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLoremData } from './redux/actions';

function App() {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchLoremData());
  }, [dispatch]);

  if (loading) {
    return (
      <div>
        <h1>Lorem Redux</h1>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Lorem Redux</h1>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Lorem Redux</h1>
      <div>
        <h2>Title: {data.title}</h2>
        <p>Body: {data.body}</p>
      </div>
    </div>
  );
}

export default App;
