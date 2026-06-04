import { MainLayout } from "../layouts/MainLayout";

type Props = {
  error?: string;
};

const ErrorPage = ({ error }: Props) => {
  return (
    <MainLayout title="Error">
      <h1>Project Quotes</h1>
      <p>{error}</p>
    </MainLayout>
  );
};

export default ErrorPage;
