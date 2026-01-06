import { Button, Card, CardBody, CardHeader } from '@nextui-org/react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Contact App
        </h1>

        <Card className="mb-6">
          <CardHeader className="flex gap-3">
            <div className="flex flex-col">
              <p className="text-small text-default-500">
                Tailwind CSS v3 + NextUI configured
              </p>
            </div>
          </CardHeader>
          <CardBody>
            <div className="flex gap-4">
              <Button color="primary">Primary</Button>
              <Button color="secondary">Secondary</Button>
              <Button color="success">Success</Button>
              <Button color="warning">Warning</Button>
              <Button color="danger">Danger</Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default App;
