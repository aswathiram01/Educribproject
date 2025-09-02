
export default function Contact(props) {
  return (
    <div className="flex p-4">
    <div className="bg-gray-100 flex items-left -10">
      <div className="max-w-sm h-50 bg-white shadow-lg rounded-xl overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src={props.img}
          alt="KG College"
        />
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800">
            {props.name}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            {props.place}
          </p>
          <p className="mt-4 text-gray-700 text-sm">
            {props.address}
          </p>
          <div className="mt-6">
            <a
              href={props.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Visit Website
            </a>
          </div>
        </div>
      </div>
    </div>
   </div>
  );
}
