import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ジャローダ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "にらむだけで 相手の 動きを 止めてしまう。 太陽エネルギーを 体内で 増幅させる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジャノビー" },

	attacks: [
		{
			name: { ja: "ダブルスラッシュ" },
			damage: "50×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568891 },
		},
	],
	rarity: "None",
	dexId: [497],
}

export default card
