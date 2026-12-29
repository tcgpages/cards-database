import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ほぼ コイル ３倍の 電力。 太陽の黒点が 多いとき なぜか 大量発生。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "でんじほう" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「でんじほう」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564811,
				tcgplayer: 596638,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [82],
}

export default card
