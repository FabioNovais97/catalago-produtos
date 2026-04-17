export function ProductCard({ name, price, category, image }) {
    return (
        <div className="product-card">
        
            <img 
                src={image} 
                alt={name} 
                className="product-image" 
            />

            
            <div className="product-info">
                <div className="product-name">{name}</div>
                <div className="product-category">{category}</div>
                <div className="product-price">R$ {price}</div>
            </div>
        </div>
    );
}