import styles from './item.module.css'

export default function Item({ ingredient }) {
    return (
        <div className={styles.itemContainer}>
            <div className={styles.imageContainer}>
                <img src="" className={styles.image} alt=""></img>
            </div>

            <div className={styles.itemName}>

                <div className={styles.name}> {ingredient.name}</div>
                <div className={styles.amount}>{ingredient.amount}{ingredient.unit}</div>
            </div>
        </div>
    )
}