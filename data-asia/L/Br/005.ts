import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "なかま どうしで はどうを だして コミュニケーションを とっている。 ひとばんじゅう はしりつづけられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キック" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルチョップ" },
			damage: "20×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669908,
				tcgplayer: 609449,
			},
		},
	],
	rarity: "None",
	dexId: [447],
}

export default card
