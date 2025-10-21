const GradientColorPicker = ({ colors, onChange }) => {
  const presetGradients = [
    ['#FF6B6B', '#FF8E53'],
    ['#4ECDC4', '#44A08D'],
    ['#FF9A8B', '#FF6B88'],
    ['#667eea', '#764ba2'],
    ['#F093FB', '#F5576C'],
    ['#4FACFE', '#00F2FE'],
    ['#43E97B', '#38F9D7'],
    ['#FFEDBC', '#F83600']
  ];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">ग्रेडिएंट रंग</label>
      
      <div className="grid grid-cols-4 gap-2">
        {presetGradients.map((gradient, index) => (
          <button
            key={index}
            onClick={() => onChange(gradient)}
            className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-green-500 transition-all transform hover:scale-110 shadow-md"
            style={{
              background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`
            }}
          />
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="color"
          value={colors[0]}
          onChange={(e) => onChange([e.target.value, colors[1]])}
          className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
        />
        <input
          type="color"
          value={colors[1]}
          onChange={(e) => onChange([colors[0], e.target.value])}
          className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
        />
        <div 
          className="flex-1 rounded-lg border border-gray-300 flex items-center justify-center text-xs text-gray-600 font-medium"
          style={{
            background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
          }}
        >
          कस्टम
        </div>
      </div>
    </div>
  );
};

export default GradientColorPicker;