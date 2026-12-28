import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バオップ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "頭の ふさは 怒ると 温度が 上がり ３００度 以上になる。 木の実を ふさで 焼いて 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひだね" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570001,
				tcgplayer: 600817,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570001,
				tcgplayer: 600817,
			},
		},
	],
	rarity: "Common",
	dexId: [513],
}

export default card
