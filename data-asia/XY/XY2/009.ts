import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "甘い 香りで 獲物を 誘い 両腕の 毒のムチを 使って 刺したり 締めたりして しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },

	attacks: [
		{
			name: { ja: "ウィップラッシュ" },
			cost: ["Grass"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 70,
			cost: ["Grass", "Grass", "Grass"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564312,
				tcgplayer: 603396,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564312 },
		},
	],
	rarity: "Uncommon",
	dexId: [407],
}

export default card
