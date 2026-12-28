import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "サイコパワーを 操り まわりの 空間を ねじ曲げる ことで 未来を 見通す ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "まねきよせる" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュからサポートを1枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "クイックターン" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563415,
				tcgplayer: 604087,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563415 },
		},
	],
	rarity: "Uncommon",
	dexId: [281],
}

export default card
