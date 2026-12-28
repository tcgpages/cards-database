import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "ドーミラーの せなかの もようには しんぴてきな ちからが やどると むかしの ひとたちは しんじていた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てっぺき" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668841 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668841 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668841,
				tcgplayer: 608513,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668841 },
		},
	],
	rarity: "Common",
	dexId: [436],
}

export default card
