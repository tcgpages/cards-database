import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "２つの 体が かみ合い 回転することで 生きるための エネルギーを 作り出している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ギアソーサー" },
			damage: "30×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605006,
				cardmarket: 569833,
			},
		},
	],
	rarity: "None",
	dexId: [599],
}

export default card
