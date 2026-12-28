import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "バネブー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "しっぽを バネがわりに して 飛び跳ねることで 心臓を 動かしているので 止まると 死ぬ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねまくる" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 568604,
				tcgplayer: 601568,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568604,
				tcgplayer: 601568,
			},
		},
	],
	rarity: "Common",
	dexId: [325],
}

export default card
