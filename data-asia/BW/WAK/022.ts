import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "なんでも じっと みつめている。 観察に 夢中に なってしまい 攻撃に きづかないことも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567924 },
		},
	],
	rarity: "None",
	dexId: [574],
}

export default card
