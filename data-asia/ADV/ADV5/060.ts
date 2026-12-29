import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "にげあし" },
			effect: { ja: "このポケモンは、ねむり・マヒでも、にげるができる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しかえし" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784072,
				tcgplayer: 612520,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784072,
				tcgplayer: 612520,
			},
		},
	],
	rarity: "Rare",
	dexId: [85],
}

export default card
