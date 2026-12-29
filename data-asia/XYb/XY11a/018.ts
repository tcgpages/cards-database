import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ウデッポウ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "体内ガスの 爆発で 水を ピストルのように 発射する。 至近距離なら 岩を 砕く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどバサミ" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562636,
				tcgplayer: 603211,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562636,
				tcgplayer: 603211,
			},
		},
	],
	rarity: "Common",
	dexId: [692],
}

export default card
