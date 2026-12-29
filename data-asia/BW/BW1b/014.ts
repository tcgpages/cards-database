import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤップ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "乾燥した 環境に 弱い。 頭の ふさに ためた 水を しっぽから まいて 湿らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569931,
				tcgplayer: 600868,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569931,
				tcgplayer: 600868,
			},
		},
	],
	rarity: "Common",
	dexId: [515],
}

export default card
