import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ガラガラGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ガラガラ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "のろわれボディ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒートボーン" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ロストブーメランGX" },
			cost: [],
			effect: {
				ja: "相手のポケモン2匹に、弱点・抵抗力を計算せず、それぞれ50ダメージ。このワザのダメージできぜつしたポケモンと、ついているすべてのカードはトラッシュせず、ロストゾーンに置く。［対戦中、自分はGXワザを1回しか使えない。］",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598329,
				cardmarket: 469819,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [105],
}

export default card
