import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ヤトウモリ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "オスは メスの ほぼ いいなり。 獲った エサも ほとんど 貢ぐので 栄養不足で 進化 できない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ガスでつつむ" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "かじる" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564669,
				tcgplayer: 596337,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [757],
}

export default card
