import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのダンバル" },
	illustrator: "Takeshi Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "体から 出ている 磁力と 地上の 磁力を 反発させて 空に 浮かぶのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812464,
				tcgplayer: 619278,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [374],
}

export default card
