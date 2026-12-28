import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "メルメタルGX" },
	illustrator: "PLANETA Otani",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "メルタン" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハードコート" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルブラスト" },
			damage: "110+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×20ダメージ追加。" },
		},
		{
			name: { ja: "パンツァーフォースGX" },
			cost: ["Metal"],
			effect: { ja: "自分のトラッシュにある鋼エネルギーを好きなだけ、このポケモンにつける。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598362,
				cardmarket: 469984,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [809],
}

export default card
