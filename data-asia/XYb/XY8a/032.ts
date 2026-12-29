import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "背中を まるめると トゲトゲの ボールみたいだ。 そのまま 転がって ぶつかってきたり 逃げたりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "スピードスター" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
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
				cardmarket: 563350,
				tcgplayer: 604040,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563350 },
		},
	],
	rarity: "Uncommon",
	dexId: [28],
}

export default card
