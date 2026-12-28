import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "カポエラー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "くるくる まわって キックをはなつ。 こうそくで まわっていると そのまま じめんに もぐっていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "トリプルキック" },
			damage: "20×",
			cost: ["Fighting"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "インファイト" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「+20」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670042,
				tcgplayer: 608284,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670042,
				tcgplayer: 608355,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [237],
}

export default card
