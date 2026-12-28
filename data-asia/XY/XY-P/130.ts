import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "催眠術で おびき寄せて 頭の 触手で 絡め取り 消化液を 浴びせて しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
		{
			type: "Ability",
			name: { ja: "あまのじゃく" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手の番に、相手が投げるコインは、すべてウラとしてあつかう。" },
		},
	],

	attacks: [
		{
			name: { ja: "どうちょうは" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 553369 },
		},
	],
	rarity: "Promo",
	dexId: [687],
}

export default card
