import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラスG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",
	level: 47,

	attacks: [
		{
			name: { ja: "ドンのしれい" },
			cost: [],
			effect: {
				ja: "自分の山札から、「スタジアム」または「名前に『ギンガ団の発明』とつくトレーナー」を合計2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。",
			},
		},
		{
			name: { ja: "きずをねらう" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。ダメージを与えるとき、すでにそのポケモンにダメージカウンターがのっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678647,
				tcgplayer: 607026,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678647,
				tcgplayer: 607026,
			},
		},
	],
	rarity: "Common",
	dexId: [430],
	suffix: "SP",
}

export default card
