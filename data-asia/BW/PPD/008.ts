import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ギギギアル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "ちびギアを 高速回転 させ  あかいコアに ためた エネルギーを  ちびギアに こめて 一気に放つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギギアル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "プラズマスチール" },
			effect: { ja: "このポケモンがいるかぎり、自分の鋼ポケモン全員は、相手の「ポケモンEX」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘビーバレット" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568181 },
		},
	],
	rarity: "None",
	dexId: [601],
}

export default card
