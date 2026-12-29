import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Kouji Tajima",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "太陽エネルギーが パワーの 源 なので 昼間は 強い。 回転すると 体が 光る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねつでこがす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "だいばくはつ" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも90ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568480,
				tcgplayer: 601672,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568480,
				tcgplayer: 601672,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [338],
}

export default card
