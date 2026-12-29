import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "アーボック" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "お腹の 模様で ひるませると 素早く 身体で 締め上げて 相手の 鼓動が 止まるのを 待つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アーボ" },

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しっぽのムチ" },
			damage: 70,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481984,
				tcgplayer: 594965,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [24],
}

export default card
