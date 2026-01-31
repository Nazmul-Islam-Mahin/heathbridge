const StatCard = ({ title, value, buttonText, buttonColor = 'purple', onButtonClick, loading = false }) => {
    const buttonClasses = {
        purple: 'bg-purple hover:bg-purple-dark',
        cyan: 'bg-cyan hover:bg-cyan-dark',
        green: 'bg-green-500 hover:bg-green-600',
    };

    return (
        <div className="stat-card">
            <div className="stat-number">{loading ? '...' : value}</div>
            <div className="stat-label">{title}</div>
            {buttonText && (
                <button
                    onClick={onButtonClick}
                    className={`${buttonClasses[buttonColor]} text-white px-4 py-2 rounded-md text-sm transition-colors w-full`}
                >
                    {buttonText}
                </button>
            )}
        </div>
    );
};

export default StatCard;
