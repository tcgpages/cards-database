import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "オオスバメ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "２本の 尾羽が ピンと 立って いれば 健康な 証拠。 優雅に 大空を 飛び回る。" },
	stage: "Stage1",
	evolveFrom: { ja: "スバメ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おいはらう" },
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える（バトル場に出すポケモンは相手が選ぶ）。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564538,
				tcgplayer: 603126,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564538,
				tcgplayer: 603126,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [277],
}

export default card
