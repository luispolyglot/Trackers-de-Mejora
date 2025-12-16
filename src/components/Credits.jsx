export default function Credits() {
  return (
    <div className="w-full flex justify-end items-end p-2 bg-gray-50 fixed bottom-0 right-0">          
    <p className="text-xs text-gray-500">
      Creado por {' '}
      <a 
        href="https://www.skool.com/@luispolyglot?g=icademy" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 font-medium transition-colors underline"
      >
        @luispolyglot
      </a>
    </p>
</div>
  )
}