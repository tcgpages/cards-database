import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "古い 遺跡に 現れる。 体の 模様は ガラルには ない 文化の もので 謎。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Metal"],
		},
		{
			name: { ja: "スピードひこう" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570236 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [436],
}

export default card
