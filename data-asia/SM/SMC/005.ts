import { Card } from "../../../interfaces"
import Set from "../SMC"

const card: Card = {
	set: Set,
	name: { ja: "カプ・ブルルGX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: { ja: "しぜんのさばき" },
			damage: "120+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを、すべてトラッシュする。その場合、60ダメージ追加。" },
		},
		{
			name: { ja: "カプワイルドGX" },
			damage: 150,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565105,
				tcgplayer: 598611,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [787],
}

export default card
