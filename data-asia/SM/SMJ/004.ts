import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "のんびりとした 性格で 気ままに 泳いでは いつも 船底に 頭を ぶつけている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おしながす" },
			effect: { ja: "自分の番に何回でも使える。自分のベンチポケモンについている水エネルギーを1個、バトルポケモンにつけ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564809,
				tcgplayer: 596644,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [195],
}

export default card
