import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },
	level: 48,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サンドカバー" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、相手の「ポケモンLV.X」全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "すなをためこむ" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギー×10ダメージを追加。のぞむなら、ダメージを与える前に、トラッシュの闘エネルギーを1枚、自分につけてよい。" },
		},
		{
			name: { ja: "グランドクエイク" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチの「進化していないポケモン」全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678135,
				tcgplayer: 607189,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678135,
				tcgplayer: 607189,
			},
		},
	],
	rarity: "Rare",
	dexId: [450],
}

export default card
