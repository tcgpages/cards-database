import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アマージョGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "アママイコ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ながしめ" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ローリングソバット" },
			damage: "90+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがこんらんなら、90ダメージ追加。" },
		},
		{
			name: { ja: "クインコマンドGX" },
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手は相手自身の手札を、4枚トラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598142,
				cardmarket: 468694,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [763],
}

export default card
