import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "１秒間に キックを １０発 繰り出す 足技の 持ち主。 鋭い 鳴き声で 威嚇する。" },
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	attacks: [
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569244,
				tcgplayer: 601368,
			},
		},
	],
	rarity: "Common",
	dexId: [256],
}

export default card
