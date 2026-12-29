import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "フローゼル" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "発達した 浮き袋で 浮かぶ。 おぼれた 人を 救助する 手伝いを している ポケモンだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },

	attacks: [
		{
			name: { ja: "きゅうしゅつ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュからポケモンを3枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "スクリューテール" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564327,
				tcgplayer: 603350,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564327 },
		},
	],
	rarity: "Uncommon",
	dexId: [419],
}

export default card
