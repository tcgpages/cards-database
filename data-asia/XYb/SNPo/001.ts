import { Card } from "../../../interfaces"
import Set from "../SNPo"

const card: Card = {
	set: Set,
	name: { ja: "オンバーン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "耳から 発する 超音波で 巨大な 岩も 粉砕する。 暗闇に 紛れて 襲いかかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "オンバット" },

	attacks: [
		{
			name: { ja: "チューニング" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、相手の手札の枚数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 120,
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563254,
				tcgplayer: 606541,
			},
		},
	],
	rarity: "None",
	dexId: [715],
}

export default card
