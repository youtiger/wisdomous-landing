import { Waitlist } from '@clerk/nextjs'

export function ClerkWaitlist() {
  return (
    <div className="w-full max-w-md mx-auto">
      <Waitlist 
        appearance={{
          elements: {
            rootBox: "w-full",
            card: "bg-transparent shadow-none",
            headerTitle: "hidden",
            headerSubtitle: "hidden",
            formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200",
            formFieldInput: "px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100",
            formFieldLabel: "text-gray-700 dark:text-gray-300",
            messageText: "text-sm text-gray-600 dark:text-gray-400",
            identityPreviewText: "text-gray-900 dark:text-white",
            identityPreviewEditButton: "text-blue-600 hover:text-blue-700"
          }
        }}
      />
    </div>
  )
}