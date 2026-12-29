import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "かいていの いわかげや あなを すみかにして くらす。きゅうばんで えものに すいつき にがさない。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },
	level: 32,

	attacks: [
		{
			name: { ja: "クラッシュボンバー" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手に特殊エネルギーがついているなら、30ダメージを追加。その後、相手の特殊エネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "アクアライナー" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のベンチポケモン1匹に、40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699029,
				tcgplayer: 605863,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699029,
				tcgplayer: 605863,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [224],
}

export default card
