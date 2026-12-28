import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "歩くのは 苦手で こけたりするが ポッチャマの プライドは 高く 気にせず 堂々と 胸を はる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569252,
				tcgplayer: 601405,
			},
		},
	],
	rarity: "Common",
	dexId: [393],
}

export default card
