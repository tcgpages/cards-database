import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "マグマのように 燃えたぎる 血液が 体を 流れている。 火山の 洞穴に 生息する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スチールワークス" },
			cost: ["Metal"],
			effect: { ja: "自分の山札を上から4枚見て、その中にある鋼エネルギーを好きなだけ、自分のポケモン1匹につける。残りのカードは山札にもどして切る。" },
		},
		{
			name: { ja: "こうてつタックル" },
			damage: 120,
			cost: ["Metal", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598244,
				cardmarket: 469359,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [485],
}

export default card
