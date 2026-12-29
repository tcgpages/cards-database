import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ダゲキ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "最強の からてチョップを 求めて 山奥に こもって 眠ることなく 修行する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっかくげり" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが「プラズマ団」のポケモンなら、40ダメージを追加。" },
		},
		{
			name: { ja: "ローキック" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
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
				cardmarket: 567555,
				tcgplayer: 602767,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567555,
				tcgplayer: 602767,
			},
		},
	],
	rarity: "Common",
	dexId: [539],
}

export default card
