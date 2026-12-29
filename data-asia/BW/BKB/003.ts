import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "ブルンゲル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "体の ほとんどが 海水。 海底には ブルンゲルが 沈めた 船で できた 城が あるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "プルリル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "うらみだま" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、ワザを使ったポケモンをどくとこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "アクアバレット" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604955,
				cardmarket: 568015,
			},
		},
	],
	rarity: "None",
	dexId: [593],
}

export default card
