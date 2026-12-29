import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "小さいながらも 暴れん坊。 目の前で 動くものが あれば とにかく かみついてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれうち" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602130,
				cardmarket: 553843,
			},
		},
	],
	rarity: "Promo",
	dexId: [158],
}

export default card
