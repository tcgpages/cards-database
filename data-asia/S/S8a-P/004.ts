import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "にせオーキドはかせ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の手札をすべて相手の山札にもどさせ、よくきってから、新たに7枚を引いて手札にさせる。" },

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594620 },
		},
	],
	rarity: "Classic Collection",
}

export default card
