import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ハリテヤマ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ちからくらべが だいすき。 はしってくる れっしゃを はりてで とめてしまう パワーを もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マクノシタ" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "はりまなげ" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669036 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669036 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669036 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669036 },
		},
	],
	rarity: "Rare",
	dexId: [297],
}

export default card
