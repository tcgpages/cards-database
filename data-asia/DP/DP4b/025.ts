import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "サクラビス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "うみの そこで くらしているが はるになると からだの ピンクいろが なぜか あざやかに いろづく。" },
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },
	level: 34,

	attacks: [
		{
			name: { ja: "ゆうわくのキッス" },
			cost: [],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。その後、新しく出てきたポケモンに10ダメージ。" },
		},
		{
			name: { ja: "サイコスナップ" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分に超エネルギーがついているなら、20ダメージを追加し、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698615,
				tcgplayer: 606836,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698615,
				tcgplayer: 606836,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [368],
}

export default card
