import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },
	level: 43,

	attacks: [
		{
			name: { ja: "かえんのうたげ" },
			cost: [],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんまでの炎エネルギーを、自分の山札から選び、自分のポケモンに好きなようにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "あやしいほのお" },
			damage: 40,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の場のエネルギーの数が、相手の場のエネルギーの数より多いなら、相手をやけどとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678600,
				tcgplayer: 607079,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678600,
				tcgplayer: 607079,
			},
		},
	],
	rarity: "Rare",
	dexId: [38],
}

export default card
