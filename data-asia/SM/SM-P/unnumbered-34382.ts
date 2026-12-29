import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "殿堂の書" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードを使ったら、自分の番は終わる。\n自分の山札を3枚引く。" },

	variants: [{ type: "holo" }],
	rarity: "Promo",
	regulationMark: "A",
}

export default card
