export default function SearchBar({ value, onChange, placeholder}){

    return(
        <input className="boder p-2 mb-4 w-full"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        />
    )
}