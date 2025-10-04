const FormField = ({ label, children, className = '', textWrap = true, obrigatorio = false }) => (
    <div className={`flex flex-col ${className}`}>
        <div className="flex items-center">
            <label className={`mb-1 text-sm font-medium text-white ${textWrap === true ? 'text-wrap' : 'xl:text-nowrap'}`}>{label}</label>
            {obrigatorio ? <span className="text-red-500 ml-1">*</span> : ""}
        </div>
        {children}
    </div>
);

const TextInput = ({defaultValue, value, readOnly, placeholder, onChange = null, onBlur = null, type = 'text', name="", maxLength = null }) =>(
            <input
                type={type}
                name={name}
                value={value}
                defaultValue={defaultValue}
                className={`${readOnly ? 'bg-gray-100' : 'bg-white'} border border-gray-50 rounded-md px-4 py-2 focus:outline-none w-full text-black`}
                readOnly={readOnly}
                onChange={onChange}
                onBlur={onBlur}
                maxLength={maxLength}
                placeholder={placeholder}
            />
        );



export { FormField, TextInput };