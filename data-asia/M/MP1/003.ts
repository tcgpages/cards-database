import { Card } from "../../../interfaces"
import Set from "../MP1"

const card: Card = {
	set: Set,
	name: { ja: "ニャオハ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "フワフワの 体毛は 植物に 近い 成分。 こまめに 顔を 洗って 乾燥を 防ぐ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみまくる" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 677306 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [906],
}

export default card
