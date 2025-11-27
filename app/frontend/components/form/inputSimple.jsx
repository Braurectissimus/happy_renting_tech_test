import PropTypes from 'prop-types'

const InputSimple = ({ onChange, placeholder = '', value = '' }) => (
  <div className="sm:col-span-4">
    <input
      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900
                 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400
                 focus:outline-2 focus:-outline-offset-2 focus:outline-sky-600 sm:text-sm/6"
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={onChange}

    />
  </div>
)

InputSimple.propTypes = {
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  value: PropTypes.string
}

export default InputSimple
