import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ラブカス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "ラブコール" },
			cost: [],
			effect: { ja: "相手のポケモンを1匹選ぶ。自分の山札から選んだポケモンと同じタイプの「ポケモン」を1枚選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "てんしのキッス" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "相手プレイヤーは、のぞむなら、山札からカードを1枚引いてよい。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678616,
				tcgplayer: 607076,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678616,
				tcgplayer: 607076,
			},
		},
	],
	rarity: "Rare",
	dexId: [370],
}

export default card
