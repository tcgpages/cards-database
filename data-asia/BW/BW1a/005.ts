import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "エルフーン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "どんなに 細い すきまでも 風のように 潜り抜けてしまう。 白い 毛玉を 残していく。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンメン" },

	attacks: [
		{
			name: { ja: "てだすけ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、自分のベンチポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "コットンガード" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569995,
				tcgplayer: 600842,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569995,
				tcgplayer: 600842,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [547],
}

export default card
