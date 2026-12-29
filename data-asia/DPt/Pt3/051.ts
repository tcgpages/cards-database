import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワールFB" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "ゴーストハンド" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のベンチポケモン1匹に、ダメージカウンターを1個のせる。" },
		},
		{
			name: { ja: "たたり" },
			damage: "10×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュのSPポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677602,
				tcgplayer: 607418,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677602,
				tcgplayer: 607418,
			},
		},
	],
	rarity: "Rare",
	dexId: [477],
	suffix: "SP",
}

export default card
