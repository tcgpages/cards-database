import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "はばたいたときの しょうげきはで あいての からだの うちがわに ちめいてきな ダメージを あたえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },
	level: 47,

	attacks: [
		{
			name: { ja: "しょうげきは" },
			damage: 10,
			cost: [],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "ついげきターン" },
			damage: "60+",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターが2個以上のっているなら、20ダメージを追加し、自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698451,
				tcgplayer: 606947,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698451,
				tcgplayer: 606947,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [469],
}

export default card
