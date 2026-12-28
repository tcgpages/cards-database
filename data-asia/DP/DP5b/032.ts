import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },
	level: 43,

	attacks: [
		{
			name: { ja: "サイコストラテジー" },
			cost: [],
			effect: {
				ja: "おたがいのプレイヤーは、それぞれ、相手の手札の枚数をかぞえてから、おたがいの手札をすべて山札にもどし、切る。その後、それぞれの山札から、かぞえた相手の手札の枚数ぶんまでのカードを引く。（カードを引くのは自分から。）",
			},
		},
		{
			name: { ja: "たまなげラッシュ" },
			damage: "50×",
			cost: ["Psychic"],
			effect: { ja: "自分の場のエネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数ぶんコインを投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698387,
				tcgplayer: 606966,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698387,
				tcgplayer: 606966,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [103],
}

export default card
