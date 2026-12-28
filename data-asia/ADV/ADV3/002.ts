import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ベトベトンex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ベトベター" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "どくをはく" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "ヘドロのうみ" },
			damage: "40+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のにげるに必要なエネルギー×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784322,
				tcgplayer: 613005,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784322,
				tcgplayer: 613005,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [89],
}

export default card
