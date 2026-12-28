import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ペロッパフ" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "わたあめのような 甘くて ベタつく 白い 糸を 出して 相手を 絡め取り 動きを 封じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ペロペロ" },
			cost: ["Fairy"],
			effect: { ja: "このポケモンの特殊状態をすべて回復する。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564019,
				tcgplayer: 603628,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564019 },
		},
	],
	rarity: "Common",
	dexId: [684],
}

export default card
