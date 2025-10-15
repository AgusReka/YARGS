const port = process.env.PORT;
const mode = process.env.MODE;

export const getConfig = () => {
  return { port, mode };
};
