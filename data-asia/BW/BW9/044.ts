import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アーケン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "古代の 化石から 復活した。 木の上で 暮らしているが 飛べず 枝から 枝を 飛び移っていた。" },
	stage: "RESTORED",
	evolveFrom: { ja: "はねの化石" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいこのよびごえ" },
			effect: { ja: "この特性は、このカードがトラッシュにあるなら、自分の番に1回使える。このカードを、自分の山札の下にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567556,
				tcgplayer: 602705,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567556,
				tcgplayer: 602705,
			},
		},
	],
	rarity: "Common",
	dexId: [566],
}

export default card
