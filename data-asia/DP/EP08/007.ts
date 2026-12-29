import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "きけんを かんじとると りょうみみを たてて けいかいする。さむい よるは けがわに かおを うずめて ねむる。" },
	stage: "Basic",
	level: "13",

	attacks: [
		{
			name: { ja: "ドローアップ" },
			cost: [],
			effect: { ja: "自分の山札のエネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "みみをのばす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690688,
				tcgplayer: 609343,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690688,
				tcgplayer: 609343,
			},
		},
	],
	rarity: "None",
	dexId: [427],
}

export default card
