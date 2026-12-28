import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドンメル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "すいこむ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの炎エネルギーを2枚まで選び、自分につける。" },
		},
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677552,
				tcgplayer: 607387,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677552,
				tcgplayer: 607387,
			},
		},
	],
	rarity: "Common",
	dexId: [322],
}

export default card
