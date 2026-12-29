import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヤナッキー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "トゲの たくさん ついた しっぽを 相手に たたきつけて 攻撃。 気性の 激しい ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤナップ" },

	attacks: [
		{
			name: { ja: "タネばくだん" },
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569904,
				tcgplayer: 600886,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569904,
				tcgplayer: 600886,
			},
		},
	],
	rarity: "Common",
	dexId: [512],
}

export default card
