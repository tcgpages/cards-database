import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "１０００年間で ７日だけ 目を 覚まし どんな 願い事でも かなえる 力を 使うという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スターダスト" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。トラッシュした場合、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ゆめみのまい" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602139,
				cardmarket: 553888,
			},
		},
	],
	rarity: "Promo",
	dexId: [385],
}

export default card
