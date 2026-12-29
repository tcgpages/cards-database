import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ニドクイン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],

	description: { ja: "硬くて 針のような ウロコが 体を 覆っている。 興奮すると 針が 逆立つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーナ" },

	attacks: [
		{
			name: { ja: "にどげり" },
			damage: "40×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "どくどくのキバ" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメカンの数は2個になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563861,
				tcgplayer: 603683,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563861,
				tcgplayer: 603683,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [31],
}

export default card
