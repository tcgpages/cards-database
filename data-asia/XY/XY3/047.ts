import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "カポエラー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "コマのように 回転しながら 戦う。 遠心力の パワーで 破壊力は １０倍だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クイックドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "ヘリコプテイロ" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564102,
				tcgplayer: 603482,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564102 },
		},
	],
	rarity: "Common",
	dexId: [237],
}

export default card
