import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "マンキー" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "普段は 機嫌が 良くても ちょっとしたことで いきなり 暴れだすから 怖いのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さるなぐり" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723879,
				tcgplayer: 593334,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [56],
}

export default card
