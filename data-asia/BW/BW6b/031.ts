import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "深い穴を 掘って 生活。 危険が 迫ると 体を 丸め 敵の 攻撃を じっと 耐える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568478,
				tcgplayer: 601625,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568478,
				tcgplayer: 601625,
			},
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
