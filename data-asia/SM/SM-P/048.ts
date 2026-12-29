import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カプ・コケコGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エアロトレイル" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の場のポケモンについている雷エネルギーを好きなだけ、このポケモンにつけ替える。つけ替えた場合、このポケモンをバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "てんくうのツメ" },
			damage: 130,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
		{
			name: { ja: "カプサンダーGX" },
			damage: "50×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手の場のポケモンについているエネルギーの数×50ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598125,
				cardmarket: 468609,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [785],
}

export default card
