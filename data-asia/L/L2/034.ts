import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "がんばんのような かたい カラに おおわれているが ちからは つよく あばれると やまも くずれてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふんしゃガス" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンの「にげるエネルギー」は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669034,
				tcgplayer: 608828,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669034 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669034 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669034 },
		},
	],
	rarity: "Uncommon",
	dexId: [247],
}

export default card
