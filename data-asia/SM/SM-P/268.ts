import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "リーフィアGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "あおばのいぶき" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。エネルギーがついている自分のポケモン1匹のHPを「50」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 110,
			cost: ["Grass", "Colorless", "Colorless"],
		},
		{
			name: { ja: "グランブルームGX" },
			cost: ["Grass"],
			effect: {
				ja: "自分のベンチのたねポケモン全員からそれぞれ進化するカードを、自分の山札から1枚ずつ選び、それぞれにのせて進化させる。そして山札を切る。［対戦中、自分はGXワザを1回しか使えない。］",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598345,
				cardmarket: 469899,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [470],
}

export default card
