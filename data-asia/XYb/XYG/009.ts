import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "だいちのこどう" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "場にスタジアムが出ているなら、20ダメージを追加。" },
		},
		{
			name: { ja: "セルストーム" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "グランドフォース" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562931,
				tcgplayer: 605396,
			},
		},
	],
	rarity: "None",
	dexId: [718],
}

export default card
