import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-105 ポケターン" },
	illustrator: "Makoto Imai",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のSPポケモン1匹と、そのポケモンについているすべてのカードを、自分の手札にもどす。" },

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
}

export default card
