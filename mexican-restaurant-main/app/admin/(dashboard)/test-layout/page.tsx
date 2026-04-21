export default function TestLayoutPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Layout Test Page</h2>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-lg">
          If you can see the sidebar on the left and the navbar at the top, then the layout is working correctly!
        </p>
        <p className="mt-4 text-green-600 font-bold">✓ Layout test passed</p>
      </div>
    </div>
  )
}
