export default async function sleeper(time: number) {
  return new Promise((resolver) => {
    setTimeout(resolver, time);
  });
}
