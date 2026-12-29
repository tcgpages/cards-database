import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ヤジロン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "いっぽんあしで かいてんしながら いどうする。こだいの いせきから みつかった めずらしい ポケモン。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "サイコバランス" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札の枚数が、相手の手札の枚数と同じになるように、自分の山札からカードを引く。（自分の手札の枚数が、相手の手札の枚数以上なら、このワザは失敗。）" },
		},
		{
			name: { ja: "スピンターン" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698634,
				tcgplayer: 606819,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698634,
				tcgplayer: 606819,
			},
		},
	],
	rarity: "Common",
	dexId: [343],
}

export default card
