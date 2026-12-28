import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 160,
	types: ["Dragon"],

	description: { ja: "ひとたび 怒ると 大暴れ。 空を 飛びながら 地上の 野山を 炎で 焼き払う。" },
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },

	attacks: [
		{
			name: { ja: "たたきこわす" },
			damage: 60,
			cost: ["Fire"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
		{
			name: { ja: "パワーハウル" },
			damage: "20×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手の手札の枚数×20ダメージ。" },
		},
		{
			name: { ja: "スチームブラスト" },
			damage: 170,
			cost: ["Fire", "Fire", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563656,
				tcgplayer: 603859,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563656,
				tcgplayer: 603859,
			},
		},
	],
	rarity: "Rare",
	dexId: [373],
}

export default card
