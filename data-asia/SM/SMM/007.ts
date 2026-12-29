import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "エンニュート" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "洞窟の 奥深くに 棲み フェロモンで メロメロに した ヤトウモリたちを 侍らせている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤトウモリ" },

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 40,
			cost: ["Psychic"],
		},
		{
			name: { ja: "スラッシュクロー" },
			damage: 90,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564670,
				tcgplayer: 596338,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [758],
}

export default card
