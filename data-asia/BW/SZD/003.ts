import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "タマゲタケ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "モンスターボールに なぜか 似ている ポケモン。 捕まえようとした 敵に 毒胞子を 吹きかけて 撃退。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルスピン" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604878,
				cardmarket: 568978,
			},
		},
	],
	rarity: "None",
	dexId: [590],
}

export default card
