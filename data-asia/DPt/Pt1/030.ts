import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },
	level: 40,

	attacks: [
		{
			name: { ja: "すいみゃく" },
			damage: "50×",
			cost: [],
			effect: {
				ja: "自分の山札のカードを上から5枚オモテにして、その中のエネルギーの枚数ぶんコインを投げ、オモテ×50ダメージ。その後、オモテにしたカードをすべて山札にもどし、山札を切る。",
			},
		},
		{
			name: { ja: "オクタンほう" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。この効果は、相手がバトル場をはなれるまで続く。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678613,
				tcgplayer: 607102,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678613,
				tcgplayer: 607102,
			},
		},
	],
	rarity: "Rare",
	dexId: [224],
}

export default card
