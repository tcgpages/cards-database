import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "カブトプス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "カブト" },
	level: 59,

	attacks: [
		{
			name: { ja: "げんしのカマ" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "のぞむなら、自分の手札から、「かいの化石」「こうらの化石」「ひみつのコハク」のうち1枚を選び、トラッシュしてよい。その場合、50ダメージを追加。" },
		},
		{
			name: { ja: "いわなだれ" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676183,
				tcgplayer: 607690,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676183,
				tcgplayer: 607690,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [141],
}

export default card
