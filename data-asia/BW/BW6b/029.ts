import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "コロモリ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "コロモリの 鼻を くっつけた 体に ハート型の 跡がつくと いいことが 起こると いわれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐる" },
			cost: ["Psychic"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "ハートスタンプ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568476,
				tcgplayer: 601638,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568476,
				tcgplayer: 601638,
			},
		},
	],
	rarity: "Common",
	dexId: [527],
}

export default card
