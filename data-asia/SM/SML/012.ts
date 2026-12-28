import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "エンニュート" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "洞窟の 奥深くに 棲み フェロモンで メロメロに した ヤトウモリたちを 侍らせている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤトウモリ" },

	attacks: [
		{
			name: { ja: "ほのおのツメ" },
			damage: 70,
			cost: ["Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564706,
				tcgplayer: 596494,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [758],
}

export default card
