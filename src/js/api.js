const client = axios.create({
  baseURL: "https://api.tvmaze.com",
  timeout: 10000
});

export async function searchShows(query){
  const { data } = await client.get("/search/shows",{ params:{ q:query }});
  return data;
}

export async function getShowWithEpisodes(id){
  const { data } = await client.get(`/shows/${id}`,{ params:{ embed:"episodes" }});
  return data;
}

export async function getCast(id){
  const { data } = await client.get(`/shows/${id}/cast`);
  return data;
}
