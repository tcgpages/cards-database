import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "だいこうぶつの くだものばかり たべていたら じぶんの くびに くだものが できるようになった。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "はっぱのめぐみ" },
			cost: ["Grass"],
			effect: { ja: "自分のベンチの草エネルギーがついているポケモン全員から、ダメージカウンターを3個ずつとる。" },
		},
		{
			name: { ja: "ふきとばし" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699007,
				tcgplayer: 605875,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699007,
				tcgplayer: 605875,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [357],
}

export default card
