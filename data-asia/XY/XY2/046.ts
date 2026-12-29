import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "雪の 多い 地方に 生息。 樹木に ツメで サインを 描き 仲間に 合図を 送る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ツメでえぐる" },
			damage: "60+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564349,
				tcgplayer: 603415,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564349 },
		},
	],
	rarity: "Uncommon",
	dexId: [461],
}

export default card
