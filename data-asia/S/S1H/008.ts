import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ラビフット" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "手を 使わずに 木の 枝から 木の実を 摘み取り リフティング。 足技を 磨く 練習。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒバニー" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "マグナムキック" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568484 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [814],
}

export default card
